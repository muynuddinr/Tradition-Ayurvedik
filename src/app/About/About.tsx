'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function AboutPage() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const teamMembers = [
    {
      name: "Dr. Ananya Sharma",
      role: "Chief Ayurvedic Physician & Founder",
      bio: "With over 25 years of experience in Ayurvedic medicine, Dr. Sharma founded Tradition Ayurvedik Clinic with a vision to make authentic Ayurvedic healing accessible to everyone.",
      education: "BAMS, MD (Ayurveda), PhD in Panchakarma",
      experience: "25+ years",
      specialties: ["Panchakarma", "Chronic Diseases", "Rejuvenation Therapy"],
      achievements: ["Published 15+ research papers", "Awarded Excellence in Ayurveda 2020", "Guest speaker at international conferences"]
    },
    {
      name: "Dr. Rajesh Patel",
      role: "Senior Ayurvedic Consultant",
      bio: "Dr. Patel specializes in diet and nutrition, helping patients achieve optimal wellness through personalized dietary plans based on Ayurvedic principles.",
      education: "BAMS, PhD (Ayurvedic Nutrition)",
      experience: "18 years",
      specialties: ["Diet & Nutrition", "Digestive Health", "Weight Management"],
      achievements: ["Developed proprietary nutrition programs", "Featured in health magazines", "Conducted 100+ workshops"]
    },
    {
      name: "Dr. Priya Desai",
      role: "Ayurvedic Therapist",
      bio: "An expert in therapeutic massage and stress management, Dr. Desai combines traditional wisdom with modern therapeutic approaches.",
      education: "BAMS, Diploma in Panchakarma, Certified Yoga Therapist",
      experience: "12 years",
      specialties: ["Ayurvedic Massage", "Stress Management", "Women's Health"],
      achievements: ["Trained 50+ therapists", "Developed stress relief programs", "Volunteer at community health camps"]
    },
    {
      name: "Dr. Vikram Singh",
      role: "Herbal Medicine Specialist",
      bio: "Dr. Singh is a master of traditional herbal formulations, dedicated to preserving ancient knowledge while making it relevant in today's world.",
      education: "BAMS, MSc (Herbal Medicine), PhD in Pharmacology",
      experience: "15 years",
      specialties: ["Herbal Formulations", "Pharmacology", "Quality Control"],
      achievements: ["Developed 20+ proprietary formulations", "Published book on herbal medicine", "Research collaborator with universities"]
    }
  ];

  const values = [
    {
      title: "Authenticity",
      description: "We practice traditional Ayurveda exactly as described in ancient texts, preserving the purity of this ancient science.",
      icon: "📜"
    },
    {
      title: "Personalization",
      description: "Every treatment plan is customized to your unique constitution (Prakriti) and specific health needs.",
      icon: "👤"
    },
    {
      title: "Holistic Approach",
      description: "We treat the whole person - mind, body, and spirit - addressing the root cause of imbalance.",
      icon: "🌿"
    },
    {
      title: "Sustainability",
      description: "We use ethically sourced, sustainable herbs and materials, respecting both nature and tradition.",
      icon: "♻️"
    }
  ];

  const milestones = [
    { year: "1998", title: "Clinic Founded", description: "Started as a small practice by Dr. Ananya Sharma" },
    { year: "2005", title: "First Expansion", description: "Moved to larger facility with expanded services" },
    { year: "2012", title: "Research Center", description: "Established dedicated Ayurvedic research division" },
    { year: "2018", title: "Wellness Center", description: "Launched comprehensive wellness programs" },
    { year: "2023", title: "Digital Transformation", description: "Introduced online consultations and digital health tracking" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-emerald-900 to-teal-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590935214131-404a0274c6c7?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-amber-300">Tradition Ayurvedik</span>
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            For over 25 years, we've been dedicated to bringing authentic Ayurvedic healing to our community with compassion and expertise.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className={`order-2 lg:order-1 ${isMounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'} transition-all duration-1000`}>
              <div className="relative">
                <div className="bg-gradient-to-br from-emerald-200 to-teal-300 rounded-3xl p-1 shadow-xl">
                  <div className="bg-white rounded-3xl p-2">
                    <div className="aspect-w-16 aspect-h-12 rounded-2xl overflow-hidden">
                      <div className="bg-gradient-to-br from-emerald-100 to-teal-200 h-full flex items-center justify-center">
                        <div className="text-center p-8">
                          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center mx-auto mb-6">
                            <span className="text-white text-4xl font-bold">T</span>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">Tradition Ayurvedik</h3>
                          <p className="text-gray-600">Est. 1998</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-amber-400/20 blur-xl"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-full bg-emerald-400/20 blur-xl"></div>
              </div>
            </div>
            
            <div className={`order-1 lg:order-2 ${isMounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'} transition-all duration-1000 delay-300`}>
              <div className="mb-6">
                <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
                  Our Journey
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Our Story
                </h2>
                <p className="text-gray-600 mb-4">
                  Founded in 1998 by Dr. Ananya Sharma, Tradition Ayurvedik Clinic began as a small practice with a big vision: to make authentic Ayurvedic healing accessible to everyone. What started as a single-room practice has grown into a comprehensive wellness center, but our commitment to traditional Ayurvedic principles remains unchanged.
                </p>
                <p className="text-gray-600">
                  We combine ancient wisdom with modern understanding to provide holistic care that addresses the root cause of imbalance. Our approach is rooted in the timeless texts of Ayurveda while being relevant to today's health challenges.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-lg font-medium text-gray-900">5000+ Happy Clients</h4>
                    <p className="text-gray-600">Transforming lives through Ayurvedic wisdom</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-lg font-medium text-gray-900">15+ Expert Practitioners</h4>
                    <p className="text-gray-600">Highly trained in traditional Ayurveda</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-lg font-medium text-gray-900">25+ Years of Excellence</h4>
                    <p className="text-gray-600">Dedicated to holistic wellness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Guided by ancient wisdom, committed to modern wellness
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide authentic Ayurvedic healing that restores balance and harmony to mind, body, and spirit. We are committed to personalized care that addresses the root cause of illness, not just symptoms, using time-tested natural therapies.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <span className="text-2xl">🔮</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be a global leader in authentic Ayurvedic healthcare, integrating ancient wisdom with modern scientific understanding. We envision a world where Ayurveda is recognized as a complete system of medicine for holistic wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do at Tradition Ayurvedik Clinic
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className={`bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 text-center hover:shadow-md transition-all duration-300 ${isMounted ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our experienced practitioners are dedicated to helping you achieve optimal health
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className={`bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden ${isMounted ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-start mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl font-bold mr-4 flex-shrink-0">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                      <p className="text-emerald-600">{member.role}</p>
                      <p className="text-sm text-gray-500 mt-1">{member.experience} experience</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{member.bio}</p>
                  
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-900 mb-2">Education:</p>
                    <p className="text-sm text-gray-600">{member.education}</p>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-900 mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-2">Achievements:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {member.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Key milestones in our 25-year history of serving the community
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-emerald-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} ${isMounted ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="w-1/2 pr-8">
                    <div className="bg-white p-6 rounded-2xl shadow-md">
                      <div className="text-emerald-600 font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-0 flex justify-center">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 border-4 border-white shadow-lg"></div>
                  </div>
                  
                  <div className="w-1/2 pl-8"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Tradition Ayurvedik
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference that authentic Ayurvedic care can make
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Authentic Knowledge</h3>
              <p className="text-gray-600">
                Our practitioners are trained in traditional Ayurvedic texts and modern medical science, ensuring authentic and effective treatments.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Natural Healing</h3>
              <p className="text-gray-600">
                We use only natural herbs, oils, and therapies that work in harmony with your body's innate healing abilities.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personalized Care</h3>
              <p className="text-gray-600">
                Every treatment plan is customized to your unique constitution and specific health needs for optimal results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-emerald-600 to-teal-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Ayurvedic Journey?
          </h2>
          <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
            Take the first step towards balanced health and wellness. Book your consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/appointment" 
              className="px-8 py-4 bg-white text-emerald-700 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Book Your Appointment
            </Link>
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white/10 transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}