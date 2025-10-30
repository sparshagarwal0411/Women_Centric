import { useState } from 'react';
import { ArrowUp, Share2, MessageCircle, X } from 'lucide-react';

export function StickyButtons() {
  const [showChatbot, setShowChatbot] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: 'Hello! How can I help you today?', isBot: true }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shareWebsite = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Women-Centric Micro-Entrepreneurship Toolkit',
          text: 'Empowering women entrepreneurs through learning, mentorship, and digital tools',
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    setChatMessages([...chatMessages, { text: inputMessage, isBot: false }]);
    setInputMessage('');

    setTimeout(() => {
      const responses = [
        "That's a great question! Let me help you with that.",
        "I can assist you with finding the right resources on our platform.",
        "Would you like to explore our learning modules or connect with a mentor?",
        "Our team will get back to you shortly with detailed information."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setChatMessages(prev => [...prev, { text: randomResponse, isBot: true }]);
    }, 1000);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <button
          onClick={scrollToTop}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg hover:shadow-2xl hover:scale-110 transition-all flex items-center justify-center group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </button>

        <button
          onClick={shareWebsite}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:shadow-2xl hover:scale-110 transition-all flex items-center justify-center group"
          aria-label="Share website"
        >
          <Share2 className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>

        <button
          onClick={() => setShowChatbot(!showChatbot)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-2xl hover:scale-110 transition-all flex items-center justify-center group"
          aria-label="Open chatbot"
        >
          {showChatbot ? (
            <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          ) : (
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
          )}
        </button>
      </div>

      {showChatbot && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] glassmorphism rounded-3xl shadow-2xl z-40 animate-fadeIn">
          <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-4 rounded-t-3xl">
            <h3 className="text-white font-bold text-lg">Chat Assistant</h3>
            <p className="text-pink-100 text-sm">We're here to help!</p>
          </div>

          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-white/50 to-pink-50/50 dark:from-gray-800/50 dark:to-gray-900/50">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                  msg.isBot
                    ? 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white'
                    : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-pink-200 dark:border-pink-500/30 rounded-b-3xl bg-white/50 dark:bg-gray-800/50">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-pink-200 dark:border-pink-500/30 focus:border-pink-400 outline-none text-sm text-gray-800 dark:text-white"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
