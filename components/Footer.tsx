import { business, districts, phoneHref, whatsappHref, defaultWhatsappMessage } from "@/lib/constants";
import { ClockIcon, PhoneIcon, WhatsAppIcon, MapPinIcon } from "./icons";

export default function Footer() {
  return (
    <footer id="iletisim" className="border-t border-white/8 bg-charcoal py-14">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <span className="font-display text-lg font-semibold text-white">
              Konfor <span className="text-ember">Oto Lastik</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist/70">
              {business.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-mist/50">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={phoneHref}
                  className="flex items-center gap-2 text-mist/80 transition-colors hover:text-ember"
                >
                  <PhoneIcon className="h-4 w-4 text-ember" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-mist/80 transition-colors hover:text-ember"
                >
                  <WhatsAppIcon className="h-4 w-4 text-ember" />
                  WhatsApp'tan Yazın
                </a>
              </li>
              <li className="flex items-center gap-2 text-mist/80">
                <ClockIcon className="h-4 w-4 text-ember" />
                7/24 Açık
              </li>
              <li className="flex items-start gap-2 text-mist/80">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                Şanlıurfa merkez ve tüm ilçeler
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-mist/50">
              Hizmet Bölgesi
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-mist/70">
              {districts.join(" · ")} ve Şanlıurfa Otobanı
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-mist/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Konfor Oto Lastik. Tüm hakları saklıdır.</p>
          <p>Şanlıurfa 7/24 Oto Lastik Servisi</p>
        </div>
      </div>
    </footer>
  );
}
