export default function FormBooking({booking, setBooking}){
    function handleChange(e){
      const value = Number(e.target.value);

      if(e.target.type === "checkbox"){
          setBooking({
              ...booking, tambahan: e.target.checked ?
              [...booking.tambahan, Number(value)] : booking.tambahan.filter(item => item !== Number(value))
          });
      } else {
          setBooking({
              ...booking, [e.target.name]:value
          });
      }
    }

    return(
        <>
            <h2 className="text-3xl font-bold text-center">Buat Pesanan</h2>
        
        <form action="" id="form-pesanan" 
            className="bg-[#ffffff] rounded-3xl relative z-1 w-3/4 mx-auto p-3 md:p-10 lg:p-10 shadow-xl">
            <div className="flex flex-wrap gap-5 lg:gap-10 w-full justify-center">
              <div className="flex flex-col w-full md:w-100">
                <label htmlFor="nama" className="font-bold">Nama Lengkap*</label>
                <input 
                  type="text" 
                  name="nama" 
                  value={booking.nama}
                  onChange={handleChange}
                  required 
                  placeholder="Nama Lengkap" 
                  id="nama" 
                className="bg-[#f3f3f3] border-2 border-[#808080] rounded-lg h-10 w-full lg:w-100"/>
              </div>

              <div className="flex flex-col w-full md:w-100">
                <label htmlFor="jenis" className="font-bold">Jenis Acara*</label>
                <select 
                  name="jenis" 
                  id="jenis"
                  value={booking.jenis}
                  onChange={handleChange} 
                  className="bg-[#f3f3f3] h-10 w-full lg:w-100 border-2 border-[#808080] rounded-md" 
                  required>
                <option value="1">Pernikahan</option>
                <option value="2">Ulang Tahun</option>
                <option value="3">Seminar</option>
                <option value="4">Korporat</option>
              </select>
            </div>

            <div className="flex flex-col w-full md:w-100">
              <label htmlFor="telepon" className="font-bold">Nomor Telepon*</label>
              <input 
                  type="tel" 
                  name="telepon"
                  value={booking.telepon}
                  onChange={handleChange}
                  id="telepon" 
                  required 
                  placeholder="Nomor Telepon"
                  pattern="[0-9]{4}-[0-9]{4}-[0-9]{4}"
                  className="bg-[#f3f3f3] h-10 w-full lg:w-100 border-2 border-[#808080] rounded-md"/>
            </div>

            <div className="flex flex-col w-full md:w-100">
              <label htmlFor="tamu" className="font-bold">Jumlah Tamu*</label>
              <input 
                  type="number" 
                  name="tamu" 
                  min={50} 
                  step={10} 
                  value={booking.tamu} 
                  onChange={handleChange}
                  required 
                  placeholder="Jumlah Tamu" 
                  id="tamu"
                  className="bg-[#f3f3f3] h-10 w-full md:w-100 border-2 border-[#808080] rounded-md"/>
            </div>

            <div className="flex flex-col w-full md:w-100">
              <label htmlFor="tanggal" className="font-bold">Tanggal Acara*</label>
              <input 
                  type="datetime-local" 
                  name="tanggal"
                  value={booking.tanggal}
                  onChange={handleChange}
                  id="tanggal" 
                  required 
                  placeholder="Tanggal Acara" 
                  className="bg-[#f3f3f3] h-10 w-full lg:w-100 border-2 border-[#808080] rounded-md"/>
            </div>

            <div className="flex flex-col w-full md:w-100">
              <label htmlFor="paket" className="font-bold">Pilihan Paket Layanan*</label>
              <select 
                  name="tingkat" 
                  value={booking.tingkat}
                  onChange={handleChange}
                  id="paket" 
                  required 
                  className="bg-[#f3f3f3] h-10 w-full lg:w-100 border-2 border-[#808080] rounded-md">
                <option value="1">Basic</option>
                <option value="2">Premium</option>
                <option value="3">Exclusive</option>
              </select>
            </div>
            </div>


            <div className="w-full lg:w-4/5 flex justify-center flex-col md:justify-self-center mt-8">
              <p className="font-bold">Layanan Tambahan (opsional)</p>
              <div className="bg-[#f3f3f3] border-2 border-[#808080] rounded-xl px-8 py-3 w-full flex 
                  flex-col md:flex-row wrap gap-5 lg:gap-15 mb-2">
                  <input type="checkbox" 
                      name="tambahan" 
                      value={1}
                      checked={booking.tambahan.includes(1)}
                      onChange={handleChange} />Upgrade Catering Buffet Premium
                  <p className="font-bold">+Rp85.000 / tamu</p>
              </div>

              <div className="bg-[#f3f3f3] border-2 border-[#808080] rounded-xl px-8 py-3 w-full flex 
                  flex-col md:flex-row wrap gap-5 lg:gap-15 mb-2">
                  <input 
                      type="checkbox" 
                      name="tambahan" 
                      value={2}
                      checked={booking.tambahan.includes(2)}
                      onChange={handleChange} />Live Music Band & DJ Performance
                  <p className="font-bold">+Rp7.500.000</p>
              </div>

              <div className="bg-[#f3f3f3] border-2 border-[#808080] rounded-xl px-8 py-3 w-full flex 
                  flex-col md:flex-row wrap gap-5 lg:gap-15">
                  <input 
                      type="checkbox" 
                      name="tambahan" 
                      value={3}
                      checked={booking.tambahan.includes(3)}
                      onChange={handleChange} />Dokumentasi Drone Aerial 4K
                  <p className="font-bold">+Rp3.500.000</p>
              </div>

            </div>

            <div className="w-full p-5 lg:p-20">
              <label htmlFor="pesan" className="font-bold">Catatan/Pesan Khusus</label>
              <textarea 
                  name="note" 
                  value={booking.note}
                  onChange={handleChange}
                  id="pesan" 
                  rows="4" 
                  className="bg-[#f3f3f3] h-30 w-full border-2 border-[#808080] rounded-md"></textarea>
            </div>

            <div className="flex justify-center">
              <button type="submit" className="w-4/5 h-10 bg-[#c8d1d9] rounded-xl shadow-xl font-bold">
                Kirim Permintaan Pesanan</button>
            </div>
          </form>
        </>
    )
}