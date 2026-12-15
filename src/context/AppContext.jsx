import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  INITIAL_CURRENT_USER,
  MOCK_USERS,
  INITIAL_EXCHANGES,
  INITIAL_TRANSACTIONS,
  INITIAL_COMMUNITIES,
  INITIAL_SERVICES,
  INITIAL_NOTIFICATIONS,
  SKILL_TAXONOMY
} from '../data/seedData';
import { getRankedMatches } from '../services/matchingService';
import { computeWeightedReputation } from '../utils/formatters';
import { readStorageJson, writeStorageJson } from '../utils/storage';
import confetti from 'canvas-confetti';

const INITIAL_CHAT_THREADS = {
  "user-2": [
    { id: "m-1", senderId: "user-2", text: "Hey Aryan! Excited to swap Python for Blender. I have my character base mesh ready.", timestamp: "Yesterday 4:15 PM" },
    { id: "m-2", senderId: "user-aryan-1", text: "Awesome Aarav! I set up the FastAPI boilerplate so we can build the backend endpoint in our next session.", timestamp: "Yesterday 4:30 PM" },
    { id: "m-3", senderId: "user-2", text: "Perfect! Let's jump into the room at 6:30 PM.", timestamp: "Today 2:10 PM" }
  ],
  "user-3": [
    { id: "m-1", senderId: "user-3", text: "Hi Aryan, I saw your React portfolio projects! Would love to learn how you structure Framer Motion variants.", timestamp: "2 days ago" },
    { id: "m-2", senderId: "user-aryan-1", text: "Hey Riya! I'd love to swap that for your Figma token workflows.", timestamp: "2 days ago" }
  ]
};

const AppContext = createContext();

export function AppProvider({ children }) {
  // Load initial state with safe localStorage persistence
  const [currentUser, setCurrentUser] = useState(() =>
    readStorageJson('skillswap_user', INITIAL_CURRENT_USER)
  );

  const [users, setUsers] = useState(() =>
    readStorageJson('skillswap_users', MOCK_USERS)
  );

  const [exchanges, setExchanges] = useState(() =>
    readStorageJson('skillswap_exchanges', INITIAL_EXCHANGES)
  );

  const [transactions, setTransactions] = useState(() =>
    readStorageJson('skillswap_transactions', INITIAL_TRANSACTIONS)
  );

  const [communities, setCommunities] = useState(() =>
    readStorageJson('skillswap_communities', INITIAL_COMMUNITIES)
  );

  const [services, setServices] = useState(() =>
    readStorageJson('skillswap_services', INITIAL_SERVICES)
  );

  const [notifications, setNotifications] = useState(() =>
    readStorageJson('skillswap_notifications', INITIAL_NOTIFICATIONS)
  );

  const [joinedCircles, setJoinedCircles] = useState(() =>
    readStorageJson('skillswap_joined_circles', [])
  );

  // Global UI states
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [activeToast, setActiveToast] = useState(null);

  // Chat threads state
  const [chatThreads, setChatThreads] = useState(INITIAL_CHAT_THREADS);

  // Persist key state safely
  useEffect(() => {
    writeStorageJson('skillswap_user', currentUser);
  }, [currentUser]);

  useEffect(() => {
    writeStorageJson('skillswap_exchanges', exchanges);
  }, [exchanges]);

  useEffect(() => {
    writeStorageJson('skillswap_transactions', transactions);
  }, [transactions]);

  useEffect(() => {
    writeStorageJson('skillswap_communities', communities);
  }, [communities]);

  useEffect(() => {
    writeStorageJson('skillswap_services', services);
  }, [services]);

  useEffect(() => {
    writeStorageJson('skillswap_notifications', notifications);
  }, [notifications]);

  useEffect(() => {
    writeStorageJson('skillswap_joined_circles', joinedCircles);
  }, [joinedCircles]);

  const toastTimeoutRef = useRef(null);

  const dismissToast = useCallback(() => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = null;
    }
    setActiveToast(null);
  }, []);

  // Trigger Toast Notification
  const showToast = useCallback((message, type = "success") => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setActiveToast({ id: Date.now(), message, type });
    toastTimeoutRef.current = setTimeout(() => {
      toastTimeoutRef.current = null;
      setActiveToast(null);
    }, 4000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  // Trigger Celebration Confetti
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF5733', '#121826', '#F59E0B', '#FAF7F2']
      });
    } catch (e) {
      console.warn("Confetti error", e);
    }
  };

  // Add or update skills in currentUser
  const addOfferedSkill = (skill) => {
    const newSkill = {
      id: `sk-${Date.now()}`,
      name: skill.name,
      level: skill.level || "Contributor",
      percentage: skill.percentage || 75,
      category: skill.category || "Technology",
      verified: false,
      endorsements: 1
    };
    setCurrentUser(prev => ({
      ...prev,
      skillsOffered: [...prev.skillsOffered, newSkill]
    }));
    showToast(`Added "${skill.name}" to skills you can teach!`);
  };

  const removeOfferedSkill = (skillId) => {
    setCurrentUser(prev => ({
      ...prev,
      skillsOffered: prev.skillsOffered.filter(s => s.id !== skillId)
    }));
    showToast("Skill removed from portfolio.", "info");
  };

  const addWantedSkill = (skill) => {
    const newSkill = {
      id: `sk-${Date.now()}`,
      name: skill.name,
      targetLevel: skill.targetLevel || "Intermediate",
      goal: skill.goal || "Master core concepts and practical workflows",
      category: skill.category || "Technology"
    };
    setCurrentUser(prev => ({
      ...prev,
      skillsWanted: [...prev.skillsWanted, newSkill]
    }));
    showToast(`Added "${skill.name}" to skills you want to learn!`);
  };

  const removeWantedSkill = (skillId) => {
    setCurrentUser(prev => ({
      ...prev,
      skillsWanted: prev.skillsWanted.filter(s => s.id !== skillId)
    }));
    showToast("Learning goal removed.", "info");
  };

  // Propose a new exchange
  const proposeExchange = (proposalData) => {
    const newExchange = {
      id: `exch-${Date.now()}`,
      partnerId: proposalData.partnerId,
      partnerName: proposalData.partnerName,
      partnerAvatar: proposalData.partnerAvatar,
      partnerCollege: proposalData.partnerCollege || "Campus Peer",
      skillOffered: proposalData.skillOffered,
      skillWanted: proposalData.skillWanted,
      type: proposalData.type || "Skill-for-Skill",
      status: "Requested",
      scheduledDate: proposalData.scheduledDate || "To be scheduled",
      duration: proposalData.duration || "60 mins",
      mode: proposalData.mode || "Online",
      credits: proposalData.type === "Skill Credits" ? 10 : 0,
      notes: proposalData.notes || "Looking forward to exchanging skills!",
      messagesCount: 1,
      createdAt: "Just now"
    };

    setExchanges(prev => [newExchange, ...prev]);

    // Add notification
    const newNotif = {
      id: `notif-${Date.now()}`,
      title: `Exchange Proposed with ${proposalData.partnerName}`,
      message: `You proposed: ${proposalData.skillOffered} ↔ ${proposalData.skillWanted}`,
      time: "Just now",
      read: false,
      type: "exchange",
      link: "/exchanges"
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Send initial message in chat thread
    const partnerId = proposalData.partnerId;
    setChatThreads(prev => ({
      ...prev,
      [partnerId]: [
        ...(prev[partnerId] || []),
        {
          id: `m-${Date.now()}`,
          senderId: currentUser.id,
          text: `[Exchange Proposal] I'd love to swap "${proposalData.skillOffered}" for your "${proposalData.skillWanted}". Message: ${proposalData.notes || 'Let me know when you are free!'}`,
          timestamp: "Just now"
        }
      ]
    }));

    showToast(`Exchange proposal sent to ${proposalData.partnerName}!`);
    return newExchange;
  };

  // Accept exchange
  const acceptExchange = (exchangeId) => {
    setExchanges(prev => prev.map(ex => {
      if (ex.id === exchangeId) {
        return { ...ex, status: "Scheduled" };
      }
      return ex;
    }));
    showToast("Exchange accepted! Session scheduled.");
  };

  // Complete exchange & release credits
  const completeExchange = (exchangeId, rating = 5, reviewText = "") => {
    let completedExch = null;
    setExchanges(prev => prev.map(ex => {
      if (ex.id === exchangeId) {
        completedExch = { ...ex, status: "Completed", ratingGiven: rating, review: reviewText };
        return completedExch;
      }
      return ex;
    }));

    // Reward credits & increment stats
    const creditBonus = 10;
    setCurrentUser(prev => ({
      ...prev,
      credits: prev.credits + creditBonus,
      teachingHours: prev.teachingHours + 1,
      completedExchanges: prev.completedExchanges + 1,
      reputation: computeWeightedReputation(prev.reputation, prev.completedExchanges, rating)
    }));

    // Add ledger transaction
    const newTx = {
      id: `tx-${Date.now()}`,
      title: `Completed session with ${completedExch?.partnerName || 'Peer'} (${completedExch?.skillOffered || 'Skill'})`,
      type: "earned",
      amount: creditBonus,
      balanceAfter: currentUser.credits + creditBonus,
      date: "Today",
      category: "Teaching"
    };
    setTransactions(prev => [newTx, ...prev]);

    // Add notification
    const newNotif = {
      id: `notif-${Date.now()}`,
      title: `+10 Skill Credits Earned!`,
      message: `Completed exchange with ${completedExch?.partnerName || 'peer'}. Your reputation increased!`,
      time: "Just now",
      read: false,
      type: "credit",
      link: "/credits"
    };
    setNotifications(prev => [newNotif, ...prev]);

    triggerConfetti();
    showToast(`Exchange completed! +10 Skill Credits earned 🎉`);
  };

  // Add new Skill Circle
  const addCommunity = ({ name, category = "Technology", description, skills = [] }) => {
    const newCircle = {
      id: `circ-${Date.now()}`,
      name,
      category,
      description,
      membersCount: 1,
      skills: skills.length > 0 ? skills : [category, "Peer Learning"],
      moderator: `${currentUser.name} (${currentUser.college})`,
      bannerColor: "bg-coral-500",
      recentPosts: 0,
      studyJamsCount: 1
    };
    setCommunities(prev => [newCircle, ...prev]);
    setJoinedCircles(prev => [...prev, newCircle.id]);
    showToast(`Circle "${name}" created! Campus peers have been notified.`);
    return newCircle;
  };

  // Toggle Skill Circle membership
  const toggleJoinCommunity = (communityId) => {
    const circle = communities.find(c => c.id === communityId);
    const isJoined = joinedCircles.includes(communityId);
    setJoinedCircles(prev =>
      isJoined ? prev.filter(id => id !== communityId) : [...prev, communityId]
    );
    showToast(
      !isJoined
        ? `Joined ${circle?.name || 'Skill Circle'}! Welcome to the circle.`
        : `Left ${circle?.name || 'Skill Circle'}.`,
      !isJoined ? 'success' : 'info'
    );
  };

  // Publish new Paid Student Service
  const addService = ({ title, category = "Technology", description, price = 499, deliveryTime = "2 Days", skills = [] }) => {
    const newService = {
      id: `srv-${Date.now()}`,
      creatorId: currentUser.id,
      creatorName: currentUser.name,
      creatorAvatar: currentUser.avatar,
      creatorCollege: currentUser.college,
      title,
      description,
      category,
      price: Number(price) || 499,
      deliveryTime,
      rating: currentUser.rating || 4.9,
      reviewsCount: 0,
      skills: skills.length > 0 ? skills : [category],
      completedOrders: 0
    };
    setServices(prev => [newService, ...prev]);
    triggerConfetti();
    showToast(`Service "${title}" published to campus marketplace!`);
    return newService;
  };

  // Send a chat message
  const sendMessage = (partnerId, text) => {
    if (!text.trim()) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      senderId: currentUser.id,
      text,
      timestamp: "Just now"
    };

    setChatThreads(prev => ({
      ...prev,
      [partnerId]: [...(prev[partnerId] || []), newMsg]
    }));

    // Simulated peer auto-reply after 1.5s
    setTimeout(() => {
      const responses = [
        "Sounds good! Looking forward to our session.",
        "Got it! I will prepare the resource materials beforehand.",
        "Perfect, that works for me. Let me know if you need anything else!",
        "Thanks for the update! Excited to learn together."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      setChatThreads(prev => ({
        ...prev,
        [partnerId]: [
          ...(prev[partnerId] || []),
          {
            id: `m-${Date.now() + 1}`,
            senderId: partnerId,
            text: randomResponse,
            timestamp: "Just now"
          }
        ]
      }));
    }, 1500);
  };

  // Mark single or all notifications as read
  const markNotificationAsRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast("All notifications marked as read", "info");
  };

  // Switch demo persona
  const switchUser = (userId) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUser(target);
      showToast(`Switched active profile to ${target.name}`);
    }
  };

  // Reset demo state
  const resetDemoState = () => {
    localStorage.clear();
    setCurrentUser(INITIAL_CURRENT_USER);
    setUsers(MOCK_USERS);
    setExchanges(INITIAL_EXCHANGES);
    setTransactions(INITIAL_TRANSACTIONS);
    setCommunities(INITIAL_COMMUNITIES);
    setServices(INITIAL_SERVICES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setJoinedCircles([]);
    setChatThreads(INITIAL_CHAT_THREADS);
    showToast("Demo state reset to initial default.");
  };

  // Get AI ranked matches for currentUser
  const rankedMatches = getRankedMatches(currentUser, users);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        exchanges,
        transactions,
        communities,
        joinedCircles,
        services,
        notifications,
        rankedMatches,
        chatThreads,
        isAIAssistantOpen,
        setIsAIAssistantOpen,
        globalSearchOpen,
        setGlobalSearchOpen,
        activeToast,
        showToast,
        dismissToast,
        triggerConfetti,
        addOfferedSkill,
        removeOfferedSkill,
        addWantedSkill,
        removeWantedSkill,
        proposeExchange,
        acceptExchange,
        completeExchange,
        addCommunity,
        toggleJoinCommunity,
        addService,
        sendMessage,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        switchUser,
        resetDemoState,
        skillsTaxonomy: SKILL_TAXONOMY
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
