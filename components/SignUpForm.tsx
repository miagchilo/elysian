import React, { useState } from 'react';
import { UserProfile, INTERESTS_LIST } from '../types';
import { Button } from './ui/Button';
import { Input, TextArea } from './ui/Input';
import { X, ArrowRight } from 'lucide-react';
import { enhanceUserBio } from '../services/geminiService';

interface SignUpFormProps {
  onClose: () => void;
}

export const SignUpForm: React.FC<SignUpFormProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>({
    username: '',
    email: '',
    age: '',
    location: '',
    interests: [],
    bio: ''
  });

  const updateData = (fields: Partial<UserProfile>) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      } else {
        if (prev.interests.length >= 5) return prev; // Limit to 5
        return { ...prev, interests: [...prev.interests, interest] };
      }
    });
  };

  const handleEnhanceBio = async () => {
    if (!formData.bio || formData.bio.length < 10) return;
    setIsEnhancing(true);
    const enhanced = await enhanceUserBio(formData.bio, formData.interests);
    updateData({ bio: enhanced });
    setIsEnhancing(false);
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      alert("Application Submitted. Review pending.");
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-black w-full max-w-3xl h-full md:h-auto md:max-h-[90vh] flex flex-col md:border border-white/10 shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
        
        {/* Header */}
        <div className="px-8 py-8 flex justify-between items-start border-b border-white/5">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-zinc-500 uppercase block mb-2">Application</span>
            <h2 className="text-2xl font-light text-white tracking-wide uppercase">
              {step === 1 && "Identity"}
              {step === 2 && "Pursuits"}
              {step === 3 && "Manifesto"}
            </h2>
          </div>
          <div className="flex items-center space-x-8">
             <span className="text-xs font-mono text-zinc-600">0{step} / 03</span>
            <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
              <X className="w-5 h-5 stroke-[1]" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar flex-1 bg-black">
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <Input 
                  label="Name / Alias" 
                  placeholder="Enter your designation" 
                  value={formData.username}
                  onChange={(e) => updateData({ username: e.target.value })}
                  autoFocus
                />
                <Input 
                  label="Email" 
                  type="email"
                  placeholder="contact@email.com" 
                  value={formData.email}
                  onChange={(e) => updateData({ email: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-8">
                  <Input 
                    label="Age" 
                    type="number"
                    placeholder="25" 
                    value={formData.age}
                    onChange={(e) => updateData({ age: parseInt(e.target.value) || '' })}
                  />
                  <Input 
                    label="Location" 
                    placeholder="City" 
                    value={formData.location}
                    onChange={(e) => updateData({ location: e.target.value })}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <p className="text-zinc-500 text-sm font-light">Select areas of focus.</p>
                <div className="grid grid-cols-2 gap-4">
                  {INTERESTS_LIST.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`
                        py-4 px-2 text-xs tracking-widest uppercase transition-all duration-300 border text-center
                        ${formData.interests.includes(interest)
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-zinc-300'
                        }
                      `}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="relative">
                  <TextArea 
                    label="Statement"
                    placeholder="Why do you seek entry?"
                    value={formData.bio}
                    onChange={(e) => updateData({ bio: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={handleEnhanceBio}
                    disabled={isEnhancing || !formData.bio}
                    className="absolute bottom-4 right-4 text-[10px] uppercase tracking-widest text-zinc-500 hover:text-white transition-colors disabled:opacity-50"
                  >
                    {isEnhancing ? '... PROCESSING' : '+ REFINE'}
                  </button>
                </div>
                
                <div className="flex items-start space-x-4 p-4 border border-white/5 bg-zinc-900/10">
                  <div className="w-1 h-1 bg-white mt-2 flex-shrink-0"></div>
                  <p className="text-[10px] text-zinc-500 leading-relaxed uppercase tracking-wide">
                    By submitting, I affirm that my intentions are pure and my word is bond.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-white/5 flex justify-between items-center bg-black">
          {step > 1 ? (
            <button onClick={handleBack} className="text-xs uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
              Back
            </button>
          ) : (
             <div></div> 
          )}

          {step < 3 ? (
            <Button onClick={handleNext} variant="primary" className="px-8 py-3">
              Next <ArrowRight className="w-3 h-3 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} variant="primary" className="px-8 py-3">
              Submit
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};