import React from "react";

import { contacts, mapEmbedSrc } from '../lib/contactContent';

export default function ContactSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 font-bodoni">
            İLETİŞİM
          </h2>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">İletişim Bilgileri</h3>
              <div className="space-y-4">
                {contacts.map((contact, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">{contact.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{contact.title}</p>
                      <p className="text-gray-300">{contact.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div
              className="map-container rounded-2xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm"
              style={{ minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <iframe
                src={mapEmbedSrc}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, width: "100%", height: 300 }}
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
