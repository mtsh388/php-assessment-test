import { useState } from "react";
import api from "../api/axios";
import Swal from "sweetalert2";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import "react-day-picker/dist/style.css";

export default function VoucherForm() {
  const [selected, setSelected] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDateSelect = (date) => {
    setSelected(date);
    setFormData({ ...formData, date: format(date, "yyyy-MM-dd") });
    setShowCalendar(false);
  };
  const [formData, setFormData] = useState({
    name: "",
    id: "",
    flightNumber: "",
    date: "",
    aircraft: "ATR",
  });
  const [seats, setSeats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSeats(null);

    const formatDate = (dateString) => {
      if (!dateString) return "";
      const [year, month, day] = dateString.split("-");
      return `${day}-${month}-${year}`;
    };

    try {
      const response = await api.post("/generate", {
        ...formData,
        date: formatDate(formData.date),
      });
      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: `Kursi telah ditetapkan: ${response.data.seats.join(", ")}`,
        confirmButtonColor: "#2563eb",
      });
      setSeats(response.data.seats);
    } catch (err) {
      let msg = "Terjadi kesalahan koneksi ke server.";
      if (err.response && err.response.status === 422) {
        const errors = err.response.data.errors;
        msg = errors[Object.keys(errors)[0]][0];
      } else {
        msg = err.response.data.message;
      }
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: msg,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Airline Voucher System
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Kru
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ID Kru
              </label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={formData.id}
                onChange={(e) =>
                  setFormData({ ...formData, id: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                No. Penerbangan
              </label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={formData.flightNumber}
                onChange={(e) =>
                  setFormData({ ...formData, flightNumber: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal
            </label>
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tanggal
              </label>
              <input
                type="text"
                readOnly
                className="w-full p-3 border border-gray-300 rounded-lg cursor-pointer"
                placeholder="Pilih tanggal"
                value={selected ? format(selected, "dd-MM-yyyy") : ""}
                onClick={() => setShowCalendar(!showCalendar)}
              />

              {showCalendar && (
                <div className="absolute z-10 bg-white shadow-lg border p-2 rounded-lg mt-1">
                  <DayPicker
                    mode="single"
                    selected={selected}
                    onSelect={handleDateSelect}
                    disabled={{ before: new Date() }}
                  />
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipe Pesawat
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={formData.aircraft}
              onChange={(e) =>
                setFormData({ ...formData, aircraft: e.target.value })
              }
            >
              <option value="ATR">ATR</option>
              <option value="Airbus 320">Airbus 320</option>
              <option value="Boeing 737 Max">Boeing 737 Max</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-lg transition duration-200 shadow-md"
          >
            {loading ? "Memproses..." : "Generate Vouchers"}
          </button>
        </form>
      </div>
    </div>
  );
}
