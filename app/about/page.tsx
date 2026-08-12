import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChefHat, ShieldCheck, Heart, Sparkles, Clock, Flame, Award, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us | Urban Tadka Kitchen',
  description:
    'Discover the story behind Urban Tadka Kitchen: our mission, certified chefs, culinary craft, and hygiene standards in Jaipur.',
};

export default function AboutPage() {
  return (
    <div className="py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <ChefHat className="w-4 h-4" />
            <span>Our Culinary Journey</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-dark tracking-tight leading-tight">
            Crafting Authentic Flavours. <br />
            <span className="text-brand-orange">Delivered With Love.</span>
          </h1>

          <p className="text-base sm:text-lg text-brand-gray-600 font-normal leading-relaxed">
            Urban Tadka Kitchen was born with a single mission: to bring authentic, restaurant-grade Indian royal cuisine directly to food lovers' dining tables without compromising on freshness or hygiene.
          </p>
        </div>

        {/* Story Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-card">
          <div className="lg:col-span-6 relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80"
              alt="Our Cloud Kitchen Chefs"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-xs font-bold text-amber-300">Sanitized State-of-the-Art Kitchen</p>
              <p className="font-heading font-extrabold text-lg">Vaishali Nagar Culinary Hub, Jaipur</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-brand-dark">
              Our Story & Philosophy
            </h2>
            <p className="text-sm text-brand-gray-600 leading-relaxed font-normal">
              We noticed that most food delivery options in the city were either overly greasy or mass-produced hours in advance. We set out to change that.
            </p>
            <p className="text-sm text-brand-gray-600 leading-relaxed font-normal">
              At Urban Tadka, every biryani handi is sealed with dough and slow dum-cooked, our paneer is prepared daily from pure milk, and our gravies simmer in small batches using traditional copper handis.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-brand-cream p-4 rounded-2xl border border-stone-200">
                <p className="font-heading font-black text-2xl text-brand-orange">10,000+</p>
                <p className="text-xs text-brand-gray-500 font-bold mt-0.5">Orders Delivered</p>
              </div>
              <div className="bg-brand-cream p-4 rounded-2xl border border-stone-200">
                <p className="font-heading font-black text-2xl text-emerald-600">4.8 / 5</p>
                <p className="text-xs text-brand-gray-500 font-bold mt-0.5">Customer Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars / Our Promise per PRD Section 43 */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading font-black text-3xl text-brand-dark">
              The Urban Tadka Four-Point Promise
            </h2>
            <p className="text-sm text-brand-gray-600 mt-1">
              The non-negotiable principles behind every dish we send out.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'Pure Freshness',
                desc: 'Zero frozen curries or artificial colorants. Every dish is cooked fresh to order upon ticket receipt.',
              },
              {
                icon: Award,
                title: 'Authentic Taste',
                desc: 'Authentic royal recipes passed down through master Lucknowi and Rajasthani chefs.',
              },
              {
                icon: ShieldCheck,
                title: 'Triple Hygiene',
                desc: 'Sanitized prep stations, temperature logging, and 100% tamper-evident safety seals.',
              },
              {
                icon: Clock,
                title: 'Fast Dispatch',
                desc: 'Specialized thermal delivery bags ensure piping hot curries reach you in 30–45 mins.',
              },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card flex flex-col items-start space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-brand-dark">
                    {p.title}
                  </h3>
                  <p className="text-xs text-brand-gray-500 leading-relaxed font-medium">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-brand-dark text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl border border-white/10">
          <h2 className="font-heading font-black text-2xl sm:text-4xl">
            Taste The Royal Difference Today
          </h2>
          <p className="text-sm text-white/70 max-w-lg mx-auto">
            Explore our curated menu and enjoy ₹100 OFF on your first order with code FIRST100.
          </p>
          <div className="pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-brand-orange to-brand-red text-white font-heading font-black text-sm px-8 py-3.5 rounded-full shadow-lg hover:shadow-glow active:scale-95 transition-all"
            >
              <span>ORDER NOW</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
