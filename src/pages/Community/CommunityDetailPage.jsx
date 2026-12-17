import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, MessageSquare, Plus, ThumbsUp, Sparkles, Calendar, Share2, Send, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { readStorageJson, writeStorageJson } from '../../utils/storage';

const DEFAULT_CIRCLE_POSTS = [
  {
    id: 'p-1',
    author: 'Aarav Sharma',
    authorCollege: 'DTU',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
    type: 'Project',
    title: 'Built a 3D procedural terrain generator in Three.js & GLSL shaders',
    content: 'Hey everyone! Just open-sourced my custom Perlin noise shader vertex displacement repo. Would love feedback on frame performance for mobile viewports.',
    likes: 18,
    liked: false,
    commentsCount: 6,
    time: '3 hours ago'
  },
  {
    id: 'p-2',
    author: 'Riya Sen',
    authorCollege: 'NID',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    type: 'Resource',
    title: 'Free Figma Design Token export script for Tailwind v3/v4',
    content: 'Sharing a quick node script that parses Figma variable JSON directly into CSS custom properties and Tailwind config extend blocks.',
    likes: 24,
    liked: false,
    commentsCount: 9,
    time: 'Yesterday'
  }
];

const DEFAULT_STUDY_JAMS = [
  { id: 'sj-1', title: 'Live Shaders & WebGL Masterclass', time: 'Saturday, 7:00 PM', host: 'Aarav Sharma', attendees: 32, rsvp: false },
  { id: 'sj-2', title: 'Interactive Framer Motion Layout Clinic', time: 'Sunday, 4:00 PM', host: 'Aryan Gour', attendees: 28, rsvp: true }
];

export const CommunityDetailPage = () => {
  const { id } = useParams();
  const { communities, currentUser, showToast } = useApp();
  const community = communities.find(c => c.id === id) || communities[0];
  const postsStorageKey = `skillswap_circle_posts_${community.id}`;
  const jamsStorageKey = `skillswap_circle_jams_${community.id}`;

  const [postType, setPostType] = useState('Question'); // Question | Project | Resource | Event
  const [postContent, setPostContent] = useState('');
  const [posts, setPosts] = useState(() =>
    readStorageJson(postsStorageKey, DEFAULT_CIRCLE_POSTS)
  );
  const [studyJams, setStudyJams] = useState(() =>
    readStorageJson(jamsStorageKey, DEFAULT_STUDY_JAMS)
  );

  useEffect(() => {
    setPosts(readStorageJson(postsStorageKey, DEFAULT_CIRCLE_POSTS));
    setStudyJams(readStorageJson(jamsStorageKey, DEFAULT_STUDY_JAMS));
  }, [postsStorageKey, jamsStorageKey]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    const newP = {
      id: `p-${Date.now()}`,
      author: currentUser.name,
      authorCollege: currentUser.college,
      avatar: currentUser.avatar,
      type: postType,
      title: `${postType}: Update by ${currentUser.name}`,
      content: postContent,
      likes: 1,
      liked: true,
      commentsCount: 0,
      time: 'Just now'
    };

    const nextPosts = [newP, ...posts];
    setPosts(nextPosts);
    writeStorageJson(postsStorageKey, nextPosts);
    setPostContent('');
    showToast(`Discussion posted to ${community.name}!`);
  };

  const handleToggleLike = (postId) => {
    setPosts(prev => {
      const next = prev.map(p => {
        if (p.id !== postId) return p;
        const willLike = !p.liked;
        return {
          ...p,
          liked: willLike,
          likes: Math.max(0, p.likes + (willLike ? 1 : -1))
        };
      });
      writeStorageJson(postsStorageKey, next);
      return next;
    });
  };

  const handleRSVP = (jamId) => {
    setStudyJams(prev => {
      const nextJams = prev.map(j => {
        if (j.id === jamId) {
          const next = !j.rsvp;
          showToast(next ? `RSVP confirmed for "${j.title}"! Added to calendar.` : "RSVP cancelled.", next ? 'success' : 'info');
          return { ...j, rsvp: next, attendees: j.attendees + (next ? 1 : -1) };
        }
        return j;
      });
      writeStorageJson(jamsStorageKey, nextJams);
      return nextJams;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 select-none">
      {/* Top back navigation */}
      <div>
        <Link to="/community" className="font-mono text-xs font-bold text-charcoal-700 hover:text-charcoal-900 inline-flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" /> Back to All Circles
        </Link>
      </div>

      {/* Circle Header Strip */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-24 h-24 text-sun-400 opacity-25 pointer-events-none" points={14} />

        <div className="space-y-3 relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase font-extrabold bg-coral-500 text-white px-2.5 py-0.5 border border-charcoal-900 shadow-editorial-sm">
              {community.category}
            </span>
            <span className="font-mono text-xs text-charcoal-600 font-bold flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> {community.membersCount} Members Active
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
            {community.name}
          </h1>

          <p className="font-sans text-sm text-charcoal-700 max-w-2xl">
            {community.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {community.skills.map((s, idx) => (
              <span key={idx} className="font-mono text-xs bg-cream-100 border border-charcoal-900 px-2 py-0.5 font-bold">
                #{s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Discussion Feed + Upcoming Sessions Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (8 cols): Post Composer & Discussion Feed */}
        <div className="lg:col-span-8 space-y-6">
          {/* Post Composer */}
          <div className="border-3 border-charcoal-900 bg-white p-5 shadow-editorial space-y-3">
            <div className="flex items-center justify-between border-b-2 border-charcoal-900 pb-2">
              <h3 className="font-display font-black text-base text-charcoal-900">
                Start a Discussion or Share a Project
              </h3>
              <div className="flex gap-1" role="group" aria-label="Post type">
                {['Question', 'Project', 'Resource', 'Event'].map(type => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={postType === type}
                    onClick={() => setPostType(type)}
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 border ${
                      postType === type
                        ? 'bg-charcoal-900 text-cream-50 border-charcoal-900'
                        : 'bg-cream-100 text-charcoal-700 border-charcoal-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={3}
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder={`Post a ${postType.toLowerCase()} to the ${community.name}...`}
              className="w-full p-3 bg-cream-50 border-2 border-charcoal-900 font-sans text-xs text-charcoal-900 outline-none focus:bg-white resize-none"
            />

            <div className="flex justify-between items-center pt-1">
              <span className="font-mono text-[11px] text-charcoal-500">Posting as {currentUser.name}</span>
              <Button
                variant="primary"
                size="sm"
                onClick={handleCreatePost}
                disabled={!postContent.trim()}
                icon={Send}
                iconPosition="right"
              >
                Post to Circle
              </Button>
            </div>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="border-2 border-charcoal-900 bg-white p-5 shadow-editorial space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img src={post.avatar} alt={post.author} className="w-10 h-10 object-cover border border-charcoal-900 shadow-editorial-sm" />
                    <div>
                      <div className="font-display font-bold text-sm text-charcoal-900">{post.author}</div>
                      <div className="font-mono text-[10px] text-charcoal-500">{post.authorCollege} · {post.time}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase font-bold bg-sun-300 px-2 py-0.5 border border-charcoal-900 shadow-editorial-sm">
                    {post.type}
                  </span>
                </div>

                <h4 className="font-display font-bold text-base text-charcoal-900 leading-snug">{post.title}</h4>
                <p className="font-sans text-xs text-charcoal-700 leading-relaxed">{post.content}</p>

                <div className="flex items-center gap-4 pt-3 border-t border-cream-300 font-mono text-xs text-charcoal-600">
                  <button
                    type="button"
                    aria-pressed={Boolean(post.liked)}
                    onClick={() => handleToggleLike(post.id)}
                    className={`flex items-center gap-1.5 font-bold transition-colors ${
                      post.liked ? 'text-coral-600' : 'hover:text-coral-600'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> {post.likes} Likes
                  </button>
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> {post.commentsCount} Comments
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column (4 cols): Upcoming Study Jams & Circle Lead */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upcoming Study Jams Card */}
          <div className="border-3 border-charcoal-900 bg-white p-5 shadow-editorial space-y-4">
            <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-2">
              <h3 className="font-display font-black text-lg text-charcoal-900">Upcoming Study Jams</h3>
              <span className="font-mono text-[10px] bg-emerald-100 text-emerald-900 px-1.5 py-0.5 border border-emerald-300 font-bold">
                LIVE
              </span>
            </div>

            <div className="space-y-3">
              {studyJams.map((jam) => (
                <div key={jam.id} className="p-3.5 bg-cream-50 border border-charcoal-900 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-display font-bold text-xs text-charcoal-900">{jam.title}</h4>
                    <span className="font-mono text-[10px] text-charcoal-500">{jam.attendees} Attending</span>
                  </div>
                  <p className="font-mono text-[11px] text-coral-600 font-bold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {jam.time}
                  </p>
                  <div className="pt-1 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-charcoal-500">Host: {jam.host}</span>
                    <Button
                      variant={jam.rsvp ? 'navy' : 'primary'}
                      size="sm"
                      onClick={() => handleRSVP(jam.id)}
                    >
                      {jam.rsvp ? 'RSVP Confirmed ✓' : 'RSVP Now'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Circle Moderator Card */}
          <div className="border-3 border-charcoal-900 bg-cream-100 p-5 shadow-editorial space-y-2 font-mono text-xs">
            <h4 className="font-bold text-charcoal-900 uppercase">Circle Leadership:</h4>
            <p className="text-charcoal-700">Moderated by <strong>{community.moderator}</strong></p>
            <p className="text-[11px] text-charcoal-500">Leading weekly campus skill roundtables and peer code reviews.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
