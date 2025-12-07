import React from 'react';
import { ArrowRight, CheckCircle, Zap, Sparkles, Smile, Command, Clock, Sliders, Lock, Shield } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Background Grid & Glow Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-200/20 rounded-full blur-[100px] opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-200/20 rounded-full blur-[120px] opacity-40"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
           <div className="bg-black text-white p-1.5 rounded-lg">
             <Sparkles className="w-5 h-5" />
           </div>
           <span className="text-xl font-bold tracking-tight">AutoRespondr</span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-black transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-black transition-colors">How it works</a>
          <a href="#" className="hover:text-black transition-colors">Enterprise</a>
          <a href="#" className="hover:text-black transition-colors">Pricing</a>
        </div>

        <div className="flex items-center space-x-4">
          <button className="hidden md:block text-sm font-medium text-gray-700 hover:text-black transition-colors">
            Log in
          </button>
          <button 
            onClick={onGetStarted}
            className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:shadow-lg hover:shadow-gray-200/50"
          >
            Sign Up Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 pt-20 pb-20 px-6 max-w-7xl mx-auto text-center flex flex-col items-center border-b border-gray-100">
        
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-8 max-w-5xl mx-auto">
          <span className="relative inline-block mr-3 md:mr-5">
            <span className="relative z-10 text-white">AI Made</span>
            <span className="absolute inset-0 bg-[#8b5cf6] transform -rotate-2 scale-110 rounded-lg shadow-xl shadow-purple-200 z-0"></span>
          </span>
          for Humans, Not Just Inboxes
        </h1>

        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Transform the way you manage communication—automate responses, detect sentiment instantly, and create a workflow where everyone thrives.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
          <button 
            onClick={onGetStarted}
            className="bg-black text-white h-14 px-8 rounded-full font-medium text-lg flex items-center space-x-2 hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 hover:scale-105 active:scale-95"
          >
            <span>Start With 15 Days Trial</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={onGetStarted}
            className="px-8 h-14 rounded-full font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all bg-white"
          >
            View Demo
          </button>
        </div>

        {/* Decorative UI Preview Card (Bottom Fade) */}
        <div className="mt-10 relative w-full max-w-5xl mx-auto">
           <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-20 h-40 bottom-0"></div>
           <div className="rounded-2xl border border-gray-200 shadow-2xl bg-white overflow-hidden opacity-90 scale-95 md:scale-100 transform transition-transform duration-1000">
              <div className="bg-gray-50 border-b border-gray-100 p-4 flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full bg-red-400"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                 <div className="w-3 h-3 rounded-full bg-green-400"></div>
                 <div className="ml-4 bg-white px-3 py-1 rounded-md text-xs text-gray-400 border border-gray-100 flex-1 text-center font-mono">
                    app.autorespondr.ai
                 </div>
              </div>
              
              {/* Mock App Interface Content */}
              <div className="p-8 text-left h-[400px] flex flex-col">
                  {/* Mock Main Content */}
                  <div className="flex flex-col h-full w-full">
                      {/* Fake Email Header */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold text-gray-800">Project Timeline Update</h3>
                            <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-md">Today, 9:41 AM</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold">AS</div>
                            <span>Alex Smith &lt;alex@example.com&gt;</span>
                        </div>
                        <div className="space-y-2">
                           <div className="h-2 w-full bg-gray-100 rounded"></div>
                           <div className="h-2 w-11/12 bg-gray-100 rounded"></div>
                           <div className="h-2 w-4/5 bg-gray-100 rounded"></div>
                        </div>
                      </div>

                      {/* Mock AI Card */}
                      <div className="bg-white rounded-xl border border-indigo-100 shadow-xl p-5 relative overflow-hidden flex-1 flex flex-col">
                         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                         
                         <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-2">
                                <div className="bg-indigo-100 p-1.5 rounded-lg">
                                    <Sparkles className="w-4 h-4 text-indigo-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800">AI Analysis</p>
                                    <p className="text-[10px] text-gray-400">Powered by Gemini</p>
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full border border-green-200">Positive</span>
                                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-full border border-blue-100">Status Check</span>
                            </div>
                         </div>
                         
                         <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 flex-1 mb-4">
                             <div className="flex space-x-2 mb-2">
                                 <div className="w-2 h-2 rounded-full bg-gray-300 mt-1"></div>
                                 <div className="h-2 w-3/4 bg-gray-200 rounded"></div>
                             </div>
                             <div className="flex space-x-2 mb-2">
                                 <div className="w-2 h-2 rounded-full bg-gray-300 mt-1"></div>
                                 <div className="h-2 w-full bg-gray-200 rounded"></div>
                             </div>
                             <div className="flex space-x-2">
                                 <div className="w-2 h-2 rounded-full bg-gray-300 mt-1"></div>
                                 <div className="h-2 w-1/2 bg-gray-200 rounded"></div>
                             </div>
                         </div>

                         <div className="flex space-x-3">
                            <div className="h-9 w-24 bg-indigo-600 rounded-lg shadow-md shadow-indigo-200"></div>
                            <div className="h-9 w-20 bg-white border border-gray-200 rounded-lg"></div>
                         </div>
                      </div>
                  </div>
              </div>

           </div>
        </div>

      </main>

      {/* Stats/Logos Strip */}
      <div className="bg-white relative z-10 py-12 border-b border-gray-100">
         <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center space-x-2 font-semibold text-lg text-gray-600">
                <CheckCircle className="w-5 h-5 text-indigo-600" />
                <span>99% Sentiment Accuracy</span>
            </div>
             <div className="flex items-center space-x-2 font-semibold text-lg text-gray-600">
                <Zap className="w-5 h-5 text-purple-600" />
                <span>&lt; 200ms Processing</span>
            </div>
             <div className="flex items-center space-x-2 font-semibold text-lg text-gray-600">
                <Shield className="w-5 h-5 text-green-600" />
                <span>Enterprise Security</span>
            </div>
         </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">master your inbox</span>
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              Stop spending hours writing emails. Let AI handle the routine while you focus on what matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:bg-white hover:border-indigo-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-indigo-600 border border-gray-100">
                <Smile className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sentiment Analysis</h3>
              <p className="text-gray-500 leading-relaxed">
                Automatically detect the emotional tone of every email. Prioritize angry customers, celebrate positive feedback, and address urgent requests instantly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:bg-white hover:border-purple-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-purple-600 border border-gray-100">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Drafting</h3>
              <p className="text-gray-500 leading-relaxed">
                Generate context-aware responses in seconds. Choose between professional, friendly, or empathetic tones to match the situation perfectly.
              </p>
            </div>

             {/* Feature 3 */}
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:bg-white hover:border-blue-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-blue-600 border border-gray-100">
                <Command className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Intent Recognition</h3>
              <p className="text-gray-500 leading-relaxed">
                Know exactly what the sender wants before you even read. Categorize emails into complaints, requests, inquiries, and more.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:bg-white hover:border-orange-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-orange-600 border border-gray-100">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Urgency Scoring</h3>
              <p className="text-gray-500 leading-relaxed">
                Never miss a deadline. Our AI assigns a 1-10 urgency score to every message, bubbling critical issues to the top of your stack.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:bg-white hover:border-pink-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-pink-600 border border-gray-100">
                <Sliders className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tone Control</h3>
              <p className="text-gray-500 leading-relaxed">
                You're in the driver's seat. Adjust response length and tone with simple controls to ensure every email sounds exactly like you.
              </p>
            </div>

             {/* Feature 6 */}
            <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:bg-white hover:border-green-100 hover:-translate-y-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-green-600 border border-gray-100">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enterprise Security</h3>
              <p className="text-gray-500 leading-relaxed">
                Your data is yours. We use ephemeral processing for analysis, ensuring your private communications never store on our servers.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-gray-50 relative border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                     Streamlined workflow for <br />
                     <span className="text-indigo-600">busy professionals</span>
                  </h2>
                  <p className="text-lg text-gray-500 mb-8">
                     No complicated setup. Just paste, analyze, and send. It’s that simple to 10x your email productivity.
                  </p>
                  
                  <div className="space-y-8">
                     <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                           <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold">1</div>
                        </div>
                        <div>
                           <h4 className="text-xl font-bold text-gray-900 mb-2">Paste Content</h4>
                           <p className="text-gray-500">Copy any email from Outlook, Gmail, or Slack and drop it into our playground.</p>
                        </div>
                     </div>
                     <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                           <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">2</div>
                        </div>
                        <div>
                           <h4 className="text-xl font-bold text-gray-900 mb-2">AI Analysis</h4>
                           <p className="text-gray-500">Gemini 2.5 Flash analyzes sentiment, intent, and drafts a perfect reply in milliseconds.</p>
                        </div>
                     </div>
                     <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                           <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">3</div>
                        </div>
                        <div>
                           <h4 className="text-xl font-bold text-gray-900 mb-2">Review & Send</h4>
                           <p className="text-gray-500">Make quick tweaks if needed, copy the response, and hit send.</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Abstract Visual */}
               <div className="relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                  <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                  <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 rotate-2 hover:rotate-0 transition-transform duration-500">
                      <div className="flex items-center space-x-2 mb-4">
                         <div className="w-10 h-10 rounded-full bg-gray-100"></div>
                         <div className="space-y-1">
                            <div className="w-24 h-3 bg-gray-100 rounded"></div>
                            <div className="w-16 h-2 bg-gray-50 rounded"></div>
                         </div>
                      </div>
                      <div className="space-y-2 mb-6">
                         <div className="w-full h-3 bg-gray-50 rounded"></div>
                         <div className="w-full h-3 bg-gray-50 rounded"></div>
                         <div className="w-3/4 h-3 bg-gray-50 rounded"></div>
                      </div>
                      <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                         <div className="flex items-center space-x-2 mb-2 text-indigo-700">
                            <Sparkles className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">AI Draft</span>
                         </div>
                         <div className="w-full h-3 bg-indigo-200/50 rounded mb-2"></div>
                         <div className="w-full h-3 bg-indigo-200/50 rounded mb-2"></div>
                         <div className="w-5/6 h-3 bg-indigo-200/50 rounded"></div>
                      </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
               <div className="col-span-1 md:col-span-1">
                  <div className="flex items-center space-x-2 mb-6">
                     <div className="bg-black text-white p-1.5 rounded-lg">
                        <Sparkles className="w-4 h-4" />
                     </div>
                     <span className="text-lg font-bold">AutoRespondr</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                     Empowering teams with intelligent email automation. Built for speed, privacy, and human connection.
                  </p>
                  <div className="flex space-x-4">
                     {/* Social placeholders */}
                     <div className="w-8 h-8 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center justify-center">
                        <span className="sr-only">Twitter</span>
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                     </div>
                  </div>
               </div>

               <div>
                  <h4 className="font-bold text-gray-900 mb-6">Product</h4>
                  <ul className="space-y-4 text-sm text-gray-500">
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Features</a></li>
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Integrations</a></li>
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Changelog</a></li>
                  </ul>
               </div>

               <div>
                  <h4 className="font-bold text-gray-900 mb-6">Company</h4>
                  <ul className="space-y-4 text-sm text-gray-500">
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Careers</a></li>
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Blog</a></li>
                     <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
                  </ul>
               </div>

               <div>
                  <h4 className="font-bold text-gray-900 mb-6">Stay Updated</h4>
                  <p className="text-sm text-gray-500 mb-4">Subscribe to our newsletter for the latest AI tips.</p>
                  <div className="flex">
                     <input type="email" placeholder="Enter email" className="bg-gray-50 border border-gray-200 rounded-l-lg px-4 py-2 text-sm outline-none focus:border-indigo-500 w-full" />
                     <button className="bg-black text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-gray-800 transition-colors">Join</button>
                  </div>
               </div>
            </div>

            <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between">
               <p className="text-sm text-gray-400">© 2024 AutoRespondr AI. All rights reserved.</p>
               <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
                  <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                  <a href="#" className="hover:text-gray-900">Terms of Service</a>
                  <a href="#" className="hover:text-gray-900">Cookie Policy</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;