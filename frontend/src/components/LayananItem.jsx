import BlueCircle from './BlueCircle';
import Tombol from './Tombol';

export default function LayananItem({ id, judul, gambar, alt, deskripsi, kebalik }) {
  return (
    <article className="text-center" id={`layanan-${id}`}>
      <h3 className="font-times text-2xl font-normal md:text-[1.75rem] lg:relative lg:top-[24px]">
        {judul}
      </h3>

      <div
        className={`mt-2 flex flex-col items-center gap-10 lg:-mt-10 ${kebalik ? 'md:flex-row-reverse' : 'md:flex-row'}`}
      >
        <div className="relative shrink-0">
          <BlueCircle
            vertikal="-bottom-4"
            horizontal={kebalik ? '-right-6' : '-left-6'}
            size={60}
            mdsize={80}
            lgsize={96}
          />
          <img
            src={gambar}
            alt={alt}
            loading="lazy"
            className="relative size-60 rounded-full bg-mist/40 object-cover md:size-80 lg:size-96"
          />
        </div>

        <div className="flex-1">
          <p className="border-y border-ink py-6 text-base leading-relaxed lg:text-lg">{deskripsi}</p>
          <div className={`mt-6 flex justify-center gap-3 ${kebalik ? 'flex-row-reverse' : ''}`}>
            <Tombol ke="/pemesanan">Pesan &gt;</Tombol>
            <Tombol href={`/portofolio.html#${id}`}>Lihat Portofolio &gt;</Tombol>
          </div>
        </div>
      </div>
    </article>
  );
}