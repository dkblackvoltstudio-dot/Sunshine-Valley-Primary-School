import { motion, AnimatePresence } from 'motion/react';
import { useState, FormEvent } from 'react';
import { Send, User, Phone, Mail, GraduationCap, CheckCircle } from 'lucide-react';

export default function AdmissionForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    childName: '',
    grade: '',
    parentName: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you'd send data to a backend here
  };

  return (
    <section id="admissions-form" className="py-24 px-6 bg-school-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-school-teal/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-school-yellow/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6"
          >
            Start the <span className="text-school-teal">Journey</span>
          </motion.h2>
          <div className="w-24 h-2 bg-school-teal mx-auto rounded-full mb-8" />
          <p className="text-xl text-slate-500 font-bold italic max-w-xl mx-auto">
            Fill out the form below and our admissions team will get in touch with you shortly.
          </p>
        </div>

        <motion.div 
          layout
          className="bg-white rounded-[48px] p-8 md:p-16 school-card-shadow border-8 border-white relative z-10"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Child's Information */}
                  <div className="space-y-6">
                    <h4 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                      <GraduationCap className="text-school-coral" />
                      Student Details
                    </h4>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-500 uppercase tracking-wider ml-2">Child's Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          required
                          type="text" 
                          placeholder="Ex: Aarav Gupta"
                          className="w-full pl-12 pr-6 py-4 bg-slate-50 border-4 border-transparent focus:border-school-teal/30 focus:bg-white rounded-3xl outline-none font-bold transition-all"
                          value={formData.childName}
                          onChange={(e) => setFormData({...formData, childName: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-500 uppercase tracking-wider ml-2">Applying for Grade</label>
                      <select 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border-4 border-transparent focus:border-school-teal/30 focus:bg-white rounded-3xl outline-none font-bold transition-all appearance-none"
                        value={formData.grade}
                        onChange={(e) => setFormData({...formData, grade: e.target.value})}
                      >
                        <option value="">Select Grade</option>
                        <option value="nursery">Nursery</option>
                        <option value="kg">Kindergarten</option>
                        <option value="1">Grade 1</option>
                        <option value="2">Grade 2</option>
                        <option value="3">Grade 3</option>
                        <option value="4">Grade 4</option>
                        <option value="5">Grade 5</option>
                      </select>
                    </div>
                  </div>

                  {/* Parent's Information */}
                  <div className="space-y-6">
                    <h4 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                      <User className="text-school-yellow" />
                      Parent Details
                    </h4>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-500 uppercase tracking-wider ml-2">Parent/Guardian Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Ex: Mrs. Sharma"
                        className="w-full px-6 py-4 bg-slate-50 border-4 border-transparent focus:border-school-yellow/30 focus:bg-white rounded-3xl outline-none font-bold transition-all"
                        value={formData.parentName}
                        onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-500 uppercase tracking-wider ml-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 00000 00000"
                          className="w-full pl-12 pr-6 py-4 bg-slate-50 border-4 border-transparent focus:border-school-yellow/30 focus:bg-white rounded-3xl outline-none font-bold transition-all"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-500 uppercase tracking-wider ml-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                      required
                      type="email" 
                      placeholder="parent@example.com"
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border-4 border-transparent focus:border-school-mint/30 focus:bg-white rounded-3xl outline-none font-bold transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-school-teal text-white py-6 rounded-3xl font-black text-2xl shadow-2xl shadow-teal-100 flex items-center justify-center gap-4 transition-shadow hover:shadow-teal-300"
                  >
                    Submit Application
                    <Send className="w-6 h-6" />
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  className="w-24 h-24 bg-school-teal/20 text-school-teal rounded-full flex items-center justify-center mx-auto mb-8"
                >
                  <CheckCircle className="w-12 h-12" />
                </motion.div>
                <h3 className="text-4xl font-black text-slate-900 mb-4">Application Received!</h3>
                <p className="text-xl text-slate-500 font-bold mb-10 max-w-sm mx-auto">
                  Thank you for choosing Sunshine Valley. Our team will contact you within 24 hours.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSubmitted(false)}
                  className="text-school-teal font-black text-lg underline underline-offset-8"
                >
                  Submit another application
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
