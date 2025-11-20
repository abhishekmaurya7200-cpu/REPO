// FULL & FINAL WORKING CODE
// ---------------------------------------------

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Shield, Target, CheckCircle, Upload, Menu, X, MessageCircle } from 'lucide-react';

const CONFIG = {
  products: [
    {
      id: 'internal',
      name: 'Internal',
      description: '🎯 INTERNAL PANEL\n\n🔫 AIM MENU:\n• Aimbot AI\n• Aim FOV\n• Ignore Knocked\n• No Recoil\n\n👁️ VISUALS:\n• ESP Line\n• ESP Box\n• ESP Box Fill Up\n• ESP Distance\n• ESP Name\n• ESP Info\n• ESP Skeleton\n• Fully Streamer Mode\n• Sound Off\n\n⚡ BRUTA:\n• Wallhack\n• Speed Hack\n• AWM Switch\n• AWM Scope\n• Camera Left/Right\n• Aimbot Toggle\n• Press Glitch\n• Fire Fast Reload',
      price: 1999,
      features: ['🎯 Aimbot AI & FOV', '👁️ Full ESP System', '⚡ Wallhack & Speed', '🎮 Streamer Mode Safe'],
          qrCode: 'https://i.ibb.co/XftdBQ2f/image.png'
    },
    {
      id: 'silent-aim',
      name: 'Silent Aim',
      price: 1799,
      description: '🎯 SILENT AIM BY FF CHEATS CORPORATION...',
      features: ['🎯 Silent Aimbot 360 V2', '⭕ FOV Circle', '👁️ ESP System', '💀 Skeleton ESP'],
        qrCode: 'https://i.ibb.co/sv6xs47k/image.png'
    },
    {
      id: 'aimkill',
      name: 'AimKill',
      price: 999,
      description: '🎯 AIMKILL MAX APK...',
      features: ['🎯 Aimkill Max+', '💥 Shake Kill v1/v2/v3', '🛡 60-70 Match Safe', '🗺 CSR & Full Map'],
        qrCode: 'https://i.ibb.co/4nfZS8cT/image.png'
    },
    {
      id: 'custom-pannel',
      name: 'Custom Pannel',
      price: 2499,
      description: '🎮 CUSTOM PANNEL...',
      features: ['🎮 All-in-One', '💎 VIP Support', '🔥 Lifetime Updates', '🛡 Anti-Ban'],
        qrCode: 'https://i.ibb.co/b5FZ0SVB/image.png'
    },
    {
      id: 'streamer-pannel',
      name: 'Streamer Pannel',
      price: 5999,
      description: '🎥 STREAMER PANNEL...',
      features: ['🎥 Stream Safe', '🌟 OBS Integration', '💎 All Features', '🔒 Protection'],
      qrCode: 'https://i.ibb.co/BHVLp5v6/image.png'
    }
  ]
};

const DISCORD_WEBHOOK =
  "https://discord.com/api/v10/webhooks/1440773433511116850/Hetl8gZCXV0pobDRQl3SR4jIS6J2BSXUUsf3mBhIc7oWFh8vVgi0KJIT2P8Tf3icuTnV";

export default function App() {

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);

  const [paymentData, setPaymentData] = useState({
    screenshot: null,
    transactionId: "",
  });

  const [userName, setUserName] = useState("");
  const [userNumber, setUserNumber] = useState("");

  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setShowPaymentPopup(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPaymentData({ ...paymentData, screenshot: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const sendToDiscord = async (payment) => {
    try {
      const formData = new FormData();

      if (payment.screenshot) {
        const response = await fetch(payment.screenshot);
        const blob = await response.blob();
        formData.append("file", blob, "payment.png");
      }

      const payload = {
        embeds: [
          {
            title: "💰 NEW PAYMENT RECEIVED",
            color: 0x667eea,
            fields: [
              { name: "👤 Name", value: payment.userName },
              { name: "📱 Number", value: payment.userNumber },
              { name: "🎮 Product", value: payment.productName },
              { name: "💵 Amount", value: `₹${payment.price}` },
              { name: "🔖 Transaction ID", value: payment.transactionId || "Not Provided" },
              { name: "⏰ Time", value: new Date().toLocaleString() }
            ],
            thumbnail: { url: payment.qrCode },
          },
        ],
      };

      formData.append("payload_json", JSON.stringify(payload));

      await fetch(DISCORD_WEBHOOK, {
        method: "POST",
        body: formData,
      });

    } catch (err) {
      console.error("Discord error:", err);
    }
  };

  const handleSubmitPayment = async () => {
    if (!paymentData.screenshot) return alert("Upload screenshot!");
    if (!userName || !userNumber) return alert("Enter name & number!");

    setIsSubmitting(true);

    const payment = {
      productName: selectedProduct.name,
      price: selectedProduct.price,
      qrCode: selectedProduct.qrCode,
      transactionId: paymentData.transactionId,
      screenshot: paymentData.screenshot,
      userName,
      userNumber,
      timestamp: Date.now(),
    };

    await sendToDiscord(payment);

    setShowSuccess(true);

    setTimeout(() => {
      setShowPaymentPopup(false);
      setShowSuccess(false);
      setSelectedProduct(null);
    }, 2500);

    setIsSubmitting(false);
  };

  const closePopup = () => {
    setShowPaymentPopup(false);
    setSelectedProduct(null);
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <h1 className="text-center text-4xl font-bold py-6">FF Cheats Corporation</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        {CONFIG.products.map((p) => (
          <div key={p.id} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold">{p.name}</h2>
            <p className="opacity-70 mt-2 whitespace-pre-line text-sm">{p.description}</p>
            <p className="text-xl mt-4 font-bold">₹{p.price}</p>
            <button
              onClick={() => handleBuyNow(p)}
              className="w-full mt-4 bg-purple-600 py-3 rounded-lg font-semibold"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>

      {showPaymentPopup && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center p-4 z-50">
          <div className="bg-white text-black rounded-xl p-6 max-w-lg w-full relative">
            <button onClick={closePopup} className="absolute top-3 right-3 text-black">
              <X size={26} />
            </button>

            {showSuccess ? (
              <div className="text-center py-10">
                <CheckCircle className="text-green-500 w-16 h-16 mx-auto" />
                <h2 className="text-2xl font-bold mt-4">Payment Submitted!</h2>
                <p className="mt-2 text-gray-700">We will verify your payment shortly.</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold">{selectedProduct.name}</h2>
                <p className="text-xl font-semibold text-purple-700">₹{selectedProduct.price}</p>

                <div className="mt-4 text-center">
                  <img src={selectedProduct.qrCode} className="w-56 mx-auto rounded-lg" />
                  <p className="text-sm mt-2 text-gray-700">Scan with PhonePe / GPay / Paytm</p>
                </div>

                <input
                  type="text"
                  placeholder="Your Full Name"
                  className="w-full mt-4 p-3 border rounded-lg"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full mt-3 p-3 border rounded-lg"
                  value={userNumber}
                  onChange={(e) => setUserNumber(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Transaction ID (optional)"
                  className="w-full mt-3 p-3 border rounded-lg"
                  value={paymentData.transactionId}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, transactionId: e.target.value })
                  }
                />

                <div className="mt-4 border-2 border-dashed p-6 rounded-lg text-center">
                  <Upload className="mx-auto mb-2" />
                  <input type="file" accept="image/*" onChange={handleFileUpload} />
                  {paymentData.screenshot && (
                    <img
                      src={paymentData.screenshot}
                      className="mt-3 rounded-lg"
                      alt="Preview"
                    />
                  )}
                </div>

                <button
                  onClick={handleSubmitPayment}
                  disabled={isSubmitting}
                  className="w-full bg-purple-700 text-white mt-5 py-3 rounded-lg text-lg"
                >
                  {isSubmitting ? "Submitting..." : "Submit Payment"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
