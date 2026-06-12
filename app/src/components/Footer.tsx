import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Leaf, Facebook, Twitter, Linkedin, Phone } from 'lucide-react';
const producteurLinks = [
  'Comment vendre',
  'Tarifs',
  'Nos engagements',
  'Success stories',
];

const distributeurLinks = [
  'Trouver des fournisseurs',
  'Commander en gros',
  'Logistique',
  'Paiements sécurisés',
];

const supportLinks = [
  'Centre d\'aide',
  'Nous contacter',
  'Conditions d\'utilisation',
  'Politique de confidentialité',
];

export default function Footer() {
  const [_email, _setEmail] = useState('');


  return (
    <footer id="contact" className="bg-[#1A1A14]">
      {/* CTA Section */}
      <div className="bg-forest py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex-1 max-w-xl">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="font-display font-bold text-[32px] sm:text-[40px] text-white leading-tight"
            >
              Prêt à rejoindre le réseau ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="mt-4 text-body-lg text-white/70"
            >
              Inscrivez-vous gratuitement en 2 minutes. Aucune carte bancaire requise.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to="/register"
                className="px-8 py-4 bg-white text-forest font-semibold rounded-radius-md hover:bg-gray-50 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                Créer un compte Producteur
              </Link>
              <Link
                to="/register"
                className="px-8 py-4 border border-white text-white font-semibold rounded-radius-md hover:bg-white/10 transition-all duration-200"
              >
                Créer un compte Distributeur
              </Link>
            </motion.div>
          </div>
          {/* Decorative Nodes */}
          <div className="hidden lg:block relative w-[300px] h-[300px]">
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full animate-[spin_60s_linear_infinite]"
            >
              <g opacity="0.3">
                {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const x = 150 + 80 * Math.cos(rad);
                  const y = 150 + 80 * Math.sin(rad);
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="8" fill="#81C784" />
                      <line
                        x1={150}
                        y1={150}
                        x2={x}
                        y2={y}
                        stroke="#81C784"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                    </g>
                  );
                })}
                <circle cx="150" cy="150" r="12" fill="#81C784" />
                {[30, 90, 150, 210, 270, 330].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const x = 150 + 50 * Math.cos(rad);
                  const y = 150 + 50 * Math.sin(rad);
                  return (
                    <g key={`inner-${i}`}>
                      <circle cx={x} cy={y} r="5" fill="#81C784" />
                      <line
                        x1={150}
                        y1={150}
                        x2={x}
                        y2={y}
                        stroke="#81C784"
                        strokeWidth="1"
                      />
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-leaf" />
              <span className="font-display font-bold text-lg text-white">
                AgriLink Pro
              </span>
            </Link>
            <p className="mt-4 text-body-sm text-[#BDBDB5] leading-relaxed">
              La plateforme B2B agricole qui connecte les producteurs camerounais aux distributeurs de confiance.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {[Facebook, Twitter, Linkedin, Phone].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-[#BDBDB5] hover:text-white transition-colors duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Producteurs Column */}
          <div>
            <h3 className="text-heading-md text-white font-semibold mb-4">
              Producteurs
            </h3>
            <ul className="space-y-3">
              {producteurLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-body-sm text-[#BDBDB5] hover:text-sage transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Distributeurs Column */}
          <div>
            <h3 className="text-heading-md text-white font-semibold mb-4">
              Distributeurs
            </h3>
            <ul className="space-y-3">
              {distributeurLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-body-sm text-[#BDBDB5] hover:text-sage transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-heading-md text-white font-semibold mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-body-sm text-[#BDBDB5] hover:text-sage transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-1">
              <p className="text-body-sm text-[#BDBDB5]">support@agrilink.cm</p>
              <p className="text-body-sm text-[#BDBDB5]">+237 6XX XXX XXX</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#42423A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-body-sm text-[#75756B]">
            © 2026 AgriLink Pro. Tous droits réservés.
          </p>
          <p className="text-body-sm text-[#75756B]">
            Propulsé par l'innovation camerounaise 🇨🇲
          </p>
        </div>
      </div>
    </footer>
  );
}
