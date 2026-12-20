import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SEEDED_PROFESSIONALS, SEEDED_REVIEWS } from '../data/professionals';
import { SEEDED_BOOKINGS, SEEDED_ENQUIRIES, EARNINGS_LEDGER } from '../data/initialState';
import { DEFAULT_CITY } from '../data/locations';
import { getStoredCollection, saveStoredCollection } from '../services/api';
import { generateId } from '../utils/formatters';

const MarketplaceContext = createContext(null);

const KEYS = {
  pros: 'professionals',
  enquiries: 'enquiries',
  bookings: 'bookings',
  reviews: 'reviews',
  saved: 'saved_ids',
  recent: 'recent_ids',
  location: 'selected_location',
  ledger: 'earnings_ledger',
};

export function MarketplaceProvider({ children }) {
  const [professionals, setProfessionals] = useState(() =>
    getStoredCollection(KEYS.pros, SEEDED_PROFESSIONALS)
  );
  const [enquiries, setEnquiries] = useState(() =>
    getStoredCollection(KEYS.enquiries, SEEDED_ENQUIRIES)
  );
  const [bookings, setBookings] = useState(() =>
    getStoredCollection(KEYS.bookings, SEEDED_BOOKINGS)
  );
  const [reviews, setReviews] = useState(() =>
    getStoredCollection(KEYS.reviews, SEEDED_REVIEWS)
  );
  const [savedIds, setSavedIds] = useState(() =>
    getStoredCollection(KEYS.saved, ['pro-arjun-mehta', 'pro-ananya-sharma', 'pro-meera-nair'])
  );
  const [recentIds, setRecentIds] = useState(() =>
    getStoredCollection(KEYS.recent, ['pro-arjun-mehta', 'pro-vikram-singh', 'pro-rohan-verma'])
  );
  const [selectedLocation, setSelectedLocationState] = useState(() =>
    getStoredCollection(KEYS.location, { city: DEFAULT_CITY, area: 'All Bhopal' })
  );
  const [ledger, setLedger] = useState(() =>
    getStoredCollection(KEYS.ledger, EARNINGS_LEDGER)
  );

  const setSelectedLocation = useCallback((loc) => {
    setSelectedLocationState(loc);
    saveStoredCollection(KEYS.location, loc);
  }, []);

  const persistPros = useCallback((next) => {
    setProfessionals(next);
    saveStoredCollection(KEYS.pros, next);
  }, []);

  const createProfessionalProfile = useCallback(
    ({ id, name, email, category, title, city = 'Bhopal', area = 'MP Nagar', experience = 1 }) => {
      const exists = professionals.some((p) => p.id === id);
      if (exists) return;
      const newPro = {
        id,
        email,
        name,
        title,
        category,
        subcategory: title,
        engagementType: ['creative', 'technical', 'events'].includes(category) ? 'project' : 'booking',
        verified: false,
        featured: false,
        avatar: '',
        avatarTone: 'bg-[#1A2250] text-white',
        coverTone: 'from-[#1A2250] to-[#334155]',
        rating: 0,
        reviewCount: 0,
        experience: Number(experience) || 1,
        city,
        area,
        distanceKm: 2.0,
        startingPrice: 1000,
        priceUnit: 'session',
        available: true,
        availabilityLabel: 'Available this week',
        responseTime: 'Under 2 hrs',
        completedJobs: 0,
        profileViews: 1,
        shortBio: `${title} serving clients across ${area} and nearby areas in ${city}.`,
        bio: `Hello, I am ${name}, a ${title} based in ${area}, ${city}. Reach out via enquiry or booking to discuss your requirements.`,
        skills: [title],
        certifications: [],
        serviceAreas: [area],
        workingHours: {
          days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          start: '09:30',
          end: '18:30',
          unavailableDates: [],
        },
        services: [
          {
            id: generateId('srv'),
            name: 'Initial Consultation',
            category,
            price: 1000,
            unit: 'session',
            duration: '60 mins',
            description: 'Discovery discussion to scope your requirements and timeline.',
          },
        ],
        portfolio: [],
      };
      persistPros([newPro, ...professionals]);
    },
    [professionals, persistPros]
  );

  const updateProfessional = useCallback(
    (proId, patch) => {
      const next = professionals.map((p) => (p.id === proId ? { ...p, ...patch } : p));
      persistPros(next);
    },
    [professionals, persistPros]
  );

  const incrementProfileView = useCallback(
    (proId) => {
      setProfessionals((prev) => {
        const next = prev.map((p) =>
          p.id === proId ? { ...p, profileViews: (p.profileViews || 0) + 1 } : p
        );
        saveStoredCollection(KEYS.pros, next);
        return next;
      });
    },
    []
  );

  const markRecentlyViewed = useCallback((proId) => {
    setRecentIds((prev) => {
      const next = [proId, ...prev.filter((id) => id !== proId)].slice(0, 6);
      saveStoredCollection(KEYS.recent, next);
      return next;
    });
  }, []);

  const toggleSaveProfessional = useCallback((proId) => {
    let added = false;
    setSavedIds((prev) => {
      if (prev.includes(proId)) {
        const next = prev.filter((id) => id !== proId);
        saveStoredCollection(KEYS.saved, next);
        added = false;
        return next;
      }
      const next = [proId, ...prev];
      saveStoredCollection(KEYS.saved, next);
      added = true;
      return next;
    });
    return added;
  }, []);

  const addService = useCallback(
    (proId, serviceData) => {
      const newService = { id: generateId('srv'), ...serviceData, price: Number(serviceData.price) || 0 };
      const next = professionals.map((p) => {
        if (p.id !== proId) return p;
        const services = [...(p.services || []), newService];
        const minPrice = Math.min(...services.map((s) => Number(s.price) || 0));
        return { ...p, services, startingPrice: minPrice || p.startingPrice };
      });
      persistPros(next);
      return newService;
    },
    [professionals, persistPros]
  );

  const updateService = useCallback(
    (proId, serviceId, patch) => {
      const next = professionals.map((p) => {
        if (p.id !== proId) return p;
        const services = (p.services || []).map((s) =>
          s.id === serviceId ? { ...s, ...patch, price: Number(patch.price ?? s.price) || 0 } : s
        );
        return { ...p, services };
      });
      persistPros(next);
    },
    [professionals, persistPros]
  );

  const deleteService = useCallback(
    (proId, serviceId) => {
      const next = professionals.map((p) => {
        if (p.id !== proId) return p;
        return { ...p, services: (p.services || []).filter((s) => s.id !== serviceId) };
      });
      persistPros(next);
    },
    [professionals, persistPros]
  );

  const addPortfolioItem = useCallback(
    (proId, item) => {
      const newItem = { id: generateId('pf'), year: String(new Date().getFullYear()), ...item };
      const next = professionals.map((p) =>
        p.id === proId ? { ...p, portfolio: [newItem, ...(p.portfolio || [])] } : p
      );
      persistPros(next);
    },
    [professionals, persistPros]
  );

  const removePortfolioItem = useCallback(
    (proId, itemId) => {
      const next = professionals.map((p) =>
        p.id === proId
          ? { ...p, portfolio: (p.portfolio || []).filter((item) => item.id !== itemId) }
          : p
      );
      persistPros(next);
    },
    [professionals, persistPros]
  );

  const submitEnquiry = useCallback((payload) => {
    const record = {
      id: `ENQ-${Math.floor(4100 + Math.random() * 899)}`,
      status: 'Pending',
      response: '',
      createdAt: new Date().toISOString(),
      ...payload,
    };
    setEnquiries((prev) => {
      const next = [record, ...prev];
      saveStoredCollection(KEYS.enquiries, next);
      return next;
    });
    return record;
  }, []);

  const updateEnquiryStatus = useCallback((enquiryId, status, response = undefined) => {
    setEnquiries((prev) => {
      const next = prev.map((e) =>
        e.id === enquiryId
          ? { ...e, status, ...(response !== undefined ? { response } : {}) }
          : e
      );
      saveStoredCollection(KEYS.enquiries, next);
      return next;
    });
  }, []);

  const createBooking = useCallback((payload) => {
    const record = {
      id: `BKG-${Math.floor(2100 + Math.random() * 899)}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      ...payload,
    };
    setBookings((prev) => {
      const next = [record, ...prev];
      saveStoredCollection(KEYS.bookings, next);
      return next;
    });
    return record;
  }, []);

  const updateBookingStatus = useCallback((bookingId, status) => {
    let completedBooking = null;
    setBookings((prev) => {
      const next = prev.map((b) => {
        if (b.id !== bookingId) return b;
        if (status === 'Completed' && b.status !== 'Completed') completedBooking = b;
        return { ...b, status };
      });
      saveStoredCollection(KEYS.bookings, next);
      return next;
    });
    if (completedBooking) {
      const payRow = {
        id: `PAY-${Math.floor(9200 + Math.random() * 799)}`,
        date: new Date().toISOString().slice(0, 10),
        client: completedBooking.customerName,
        service: completedBooking.serviceName,
        amount: Number(completedBooking.servicePrice) || 0,
        status: 'Settled',
      };
      setLedger((prev) => {
        const next = [payRow, ...prev];
        saveStoredCollection(KEYS.ledger, next);
        return next;
      });
      setProfessionals((prev) => {
        const next = prev.map((p) =>
          p.id === completedBooking.professionalId
            ? { ...p, completedJobs: (p.completedJobs || 0) + 1 }
            : p
        );
        saveStoredCollection(KEYS.pros, next);
        return next;
      });
    }
  }, []);

  const addReview = useCallback(
    ({ professionalId, authorName, authorRole, rating, comment }) => {
      const rev = {
        id: generateId('rev'),
        professionalId,
        authorName,
        authorRole: authorRole || 'Skillora Customer',
        rating: Number(rating),
        date: new Date().toISOString().slice(0, 10),
        comment,
        reply: '',
      };
      setReviews((prev) => {
        const next = [rev, ...prev];
        saveStoredCollection(KEYS.reviews, next);
        return next;
      });
      // Recalculate professional rating average
      setProfessionals((prev) => {
        const next = prev.map((p) => {
          if (p.id !== professionalId) return p;
          const totalCount = (p.reviewCount || 0) + 1;
          const weighted = ((p.rating || 0) * (p.reviewCount || 0) + Number(rating)) / totalCount;
          return {
            ...p,
            reviewCount: totalCount,
            rating: Number(weighted.toFixed(1)),
          };
        });
        saveStoredCollection(KEYS.pros, next);
        return next;
      });
      return rev;
    },
    []
  );

  const replyToReview = useCallback((reviewId, reply) => {
    setReviews((prev) => {
      const next = prev.map((r) => (r.id === reviewId ? { ...r, reply } : r));
      saveStoredCollection(KEYS.reviews, next);
      return next;
    });
  }, []);

  const getProfessionalById = useCallback(
    (id) => professionals.find((p) => p.id === id) || null,
    [professionals]
  );

  const getReviewsForPro = useCallback(
    (proId) => reviews.filter((r) => r.professionalId === proId),
    [reviews]
  );

  const value = useMemo(
    () => ({
      professionals,
      enquiries,
      bookings,
      reviews,
      savedIds,
      recentIds,
      selectedLocation,
      ledger,
      setSelectedLocation,
      createProfessionalProfile,
      updateProfessional,
      incrementProfileView,
      markRecentlyViewed,
      toggleSaveProfessional,
      addService,
      updateService,
      deleteService,
      addPortfolioItem,
      removePortfolioItem,
      submitEnquiry,
      updateEnquiryStatus,
      createBooking,
      updateBookingStatus,
      addReview,
      replyToReview,
      getProfessionalById,
      getReviewsForPro,
    }),
    [
      professionals,
      enquiries,
      bookings,
      reviews,
      savedIds,
      recentIds,
      selectedLocation,
      ledger,
      setSelectedLocation,
      createProfessionalProfile,
      updateProfessional,
      incrementProfileView,
      markRecentlyViewed,
      toggleSaveProfessional,
      addService,
      updateService,
      deleteService,
      addPortfolioItem,
      removePortfolioItem,
      submitEnquiry,
      updateEnquiryStatus,
      createBooking,
      updateBookingStatus,
      addReview,
      replyToReview,
      getProfessionalById,
      getReviewsForPro,
    ]
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used within MarketplaceProvider');
  return ctx;
}
