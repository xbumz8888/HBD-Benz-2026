import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import memoryPhoto from "./img-2278.jpg";
import punPhoto from "./pun.png";

const birthdayMessage = `สุขสันต์วันเกิดนะที่รัก 🎂

💌 ขอบคุณที่เข้ามาเป็นความสุขและเติมความหมายให้ทุกวันของเค้า

🌈 ขอให้สิ่งที่เธอปรารถนาค่อยๆ เป็นจริง มีแต่รอยยิ้มและหัวเราะ

🛡️ เค้าจะอยู่ข้างๆ ดูแลเธอเสมอ อย่าคิดมากเกินไปนะ

รักนะ จุ้บก่อน 1 ที 💖`;

// คอมโพเนนต์สำหรับทำพลุกระดาษ (ใช้ Canvas)
const CanvasConfetti = ({ show }) => {
  useEffect(() => {
    if (!show) return;
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const pieces = [];
    const colors = ["#E29578", "#D4C4B7", "#ffffff", "#fca5a5", "#fdba74"];
    for (let i = 0; i < 150; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 8 + 4,
        h: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: Math.random() * 3 + 2,
        vx: Math.random() * 2 - 1,
        rot: Math.random() * 360,
        rotSpeed: Math.random() * 5 - 2.5,
      });
    }

    let animationId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.rotSpeed;
        if (p.y > canvas.height) p.y = -10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [show]);

  return show ? (
    <canvas id="confetti-canvas" className="fixed inset-0 pointer-events-none z-50" />
  ) : null;
};

const CakeFloaties = ({ active }) => {
  const [cakes, setCakes] = useState([]);

  useEffect(() => {
    if (!active) {
      setCakes([]);
      return undefined;
    }

    let cakeId = 0;
    const lifetime = 12000;

    const spawnCake = () => {
      cakeId += 1;
      const now = Date.now();
      const newCake = {
        id: cakeId,
        left: Math.random() * 100,
        duration: 8 + Math.random() * 6,
        size: 1 + Math.random() * 0.8,
        created: now,
      };
      setCakes((prev) => {
        const fresh = prev.filter((cake) => now - cake.created < lifetime);
        return [...fresh, newCake];
      });
    };

    spawnCake();
    const interval = setInterval(spawnCake, 350);

    return () => clearInterval(interval);
  }, [active]);

  if (!active && cakes.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[5]">
      <AnimatePresence>
        {cakes.map((cake) => (
          <motion.span
            key={cake.id}
            initial={{ y: "120%", opacity: 0 }}
            animate={{ y: "-20%", opacity: 0.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: cake.duration, ease: "linear" }}
            style={{
              position: "absolute",
              left: `${cake.left}%`,
              bottom: "-15%",
              fontSize: `${cake.size}rem`,
            }}
          >
            🎂
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};

// คอมโพเนนต์การ์ดขูด
const ScratchCard = ({ text, onScratchComplete }) => {
  const [isScratched, setIsScratched] = useState(false);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const [canvasSize, setCanvasSize] = useState({ width: 400, height: 200 });

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const updateSize = () => {
      if (!containerRef.current || !textRef.current) return;
      const width = containerRef.current.offsetWidth || 400;
      const textHeight = textRef.current.offsetHeight || 0;
      const desiredHeight = Math.max(Math.round(textHeight + 64), 180);
      setCanvasSize((prev) => {
        const next = {
          width: Math.round(width),
          height: desiredHeight,
        };
        if (prev.width === next.width && prev.height === next.height) {
          return prev;
        }
        return next;
      });
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(containerRef.current);

    window.addEventListener("resize", updateSize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, [text]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;

    ctx.fillStyle = "#e0d4c8";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#d4c4b7";
    for (let i = 0; i < 50; i++) {
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        10,
        2,
      );
    }

    ctx.font = "16px Prompt";
    ctx.fillStyle = "#8a7f71";
    ctx.textAlign = "center";
    ctx.fillText("✨ ขูดเพื่อดูข้อความ ✨", canvas.width / 2, canvas.height / 2);

    let isDrawing = false;

    const getTouchPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.touches[0].clientX - rect.left) * (canvas.width / rect.width),
        y: (e.touches[0].clientY - rect.top) * (canvas.height / rect.height),
      };
    };
    const getMousePos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height),
      };
    };

    const scratch = (x, y) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      checkScratched();
    };

    const checkScratched = () => {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) {
          transparentPixels++;
        }
      }
      const percentScratched = transparentPixels / (pixels.length / 4);
      if (percentScratched > 0.5 && !isScratched) {
        setIsScratched(true);
        if (onScratchComplete) onScratchComplete();
      }
    };

    const handleDown = (e) => {
      isDrawing = true;
      e.preventDefault();
    };
    const handleUp = () => {
      isDrawing = false;
    };

    const handleMouseMove = (e) => {
      if (!isDrawing) return;
      const pos = getMousePos(e);
      scratch(pos.x, pos.y);
    };
    const handleTouchMove = (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      const pos = getTouchPos(e);
      scratch(pos.x, pos.y);
    };

    canvas.addEventListener("mousedown", handleDown);
    canvas.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleUp);

    canvas.addEventListener("touchstart", handleDown, { passive: false });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleUp);

    return () => {
      canvas.removeEventListener("mousedown", handleDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleUp);
      canvas.removeEventListener("touchstart", handleDown);
      canvas.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleUp);
    };
  }, [isScratched, onScratchComplete, text, canvasSize]);

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl overflow-hidden shadow-sm border border-[#f0ece6] bg-white"
      style={{ minHeight: `${canvasSize.height}px` }}
    >
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <p
          ref={textRef}
          className="text-lg md:text-xl leading-relaxed text-[#5C4D42] font-medium whitespace-pre-wrap text-center"
        >
          {text}
        </p>
      </div>
      <motion.canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        animate={isScratched ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`absolute inset-0 w-full h-full touch-none ${
          isScratched ? "pointer-events-none" : "cursor-crosshair"
        }`}
      />
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [passwordHint, setPasswordHint] = useState("");
  const [hasScratchedMessage, setHasScratchedMessage] = useState(false);
  const [showGiftPopup, setShowGiftPopup] = useState(false);
  const [showPunOverlay, setShowPunOverlay] = useState(false);
  const kissHintText = "จุ้บก่อน 1 ทีเค้าถึงจะบอกรหัสนะ 💋";
  const secretCode = "04032545";
  const maxPasswordLength = secretCode.length;
  const codeSlots = Array.from({ length: maxPasswordLength });

  useEffect(() => {
    if (step === 1) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 7000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [step]);

  useEffect(() => {
    if (!showPunOverlay) {
      return undefined;
    }
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 6000);
    return () => clearTimeout(timer);
  }, [showPunOverlay]);

  useEffect(() => {
    if (step !== 1) {
      setHasScratchedMessage(false);
      setShowGiftPopup(false);
      setShowPunOverlay(false);
      return;
    }

    if (hasScratchedMessage) {
      const popupTimer = setTimeout(() => setShowGiftPopup(true), 10000);
      return () => clearTimeout(popupTimer);
    }
  }, [step, hasScratchedMessage]);

  const handleCorrectCode = () => {
    setShowPasswordModal(false);
    setEnvelopeOpen(true);
    setTimeout(() => setStep(1), 1500);
  };

  const handleConfirmCode = () => {
    if (passwordInput === secretCode) {
      handleCorrectCode();
    } else {
      setPasswordError(true);
      setPasswordHint(kissHintText);
      setPasswordInput("");
      setTimeout(() => {
        setPasswordError(false);
        setPasswordHint("");
      }, 2000);
    }
  };

  const appendDigit = (digit) => {
    setPasswordInput((prev) => {
      if (prev.length >= maxPasswordLength) return prev;
      return prev + digit;
    });
  };

  const handleDeleteDigit = () => {
    setPasswordInput((prev) => prev.slice(0, -1));
  };

  const keypadLayout = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["del", "0", "ok"],
  ];

  const renderKeyLabel = (value) => {
    if (value === "del") return "⌫";
    if (value === "ok") return "ยืนยัน";
    return value;
  };

  const handleKeypadPress = (value) => {
    if (value === "del") {
      handleDeleteDigit();
    } else if (value === "ok") {
      handleConfirmCode();
    } else {
      appendDigit(value);
    }
  };

  const isConfirmDisabled = passwordInput.length !== maxPasswordLength;

  const handleScratchComplete = () => {
    setHasScratchedMessage((prev) => prev || true);
  };

  const handleGiftClaim = () => {
    setShowGiftPopup(false);
    setShowPunOverlay(true);
  };

  const closePunOverlay = () => {
    setShowPunOverlay(false);
  };

  return (
    <div
      className={`min-h-screen font-prompt text-[#5C4D42] flex items-center justify-center overflow-hidden relative selection:bg-[#E29578] selection:text-white transition-colors duration-1000 ${
        step === 0 ? "bg-[#FFB085]" : "bg-[#FAF9F6]"
      }`}
    >
      <CanvasConfetti show={step === 1 && showConfetti} />
      <CakeFloaties active />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center justify-center text-center px-4 z-10"
          >
            <motion.div
              className="relative w-40 h-28 md:w-56 md:h-40 mb-10 cursor-pointer"
              onClick={!envelopeOpen ? () => setShowPasswordModal(true) : undefined}
              whileHover={!envelopeOpen ? { scale: 1.1, rotate: [-2, 2, -2, 0] } : {}}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="absolute inset-0 bg-[#e0d4c8] rounded-md shadow-md border border-[#c4b6a6]"></div>

              <motion.div
                initial={{ y: 0, opacity: 0 }}
                animate={envelopeOpen ? { y: -40, opacity: 1 } : { y: 0, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute inset-x-2 top-2 bottom-2 bg-white rounded-sm shadow-sm flex items-center justify-center border border-[#eee]"
              >
                <span className="text-3xl">💖</span>
              </motion.div>

              <div
                className="absolute inset-y-0 left-0 w-1/2 bg-[#f0e6d8] border-r border-[#d6c9bc] rounded-l-md"
                style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
              ></div>
              <div
                className="absolute inset-y-0 right-0 w-1/2 bg-[#f0e6d8] border-l border-[#d6c9bc] rounded-r-md"
                style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
              ></div>
              <div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-[#f5efe6] border-t border-[#d6c9bc] rounded-b-md"
                style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }}
              ></div>

              <motion.div
                initial={{ rotateX: 0 }}
                animate={envelopeOpen ? { rotateX: 180, zIndex: -1 } : { rotateX: 0, zIndex: 10 }}
                transition={{ duration: 0.6 }}
                style={{ transformOrigin: "top" }}
                className="absolute inset-x-0 top-0 h-1/2 bg-[#e8dcd0] border-b border-[#c4b6a6] rounded-t-md origin-top"
              >
                <div className="absolute w-full h-full" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}></div>
              </motion.div>

              <AnimatePresence>
                {!envelopeOpen && (
                  <motion.div
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-[#E29578] rounded-full flex items-center justify-center shadow-sm"
                  >
                    <span className="text-white text-xs">💌</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence mode="wait">
              {!envelopeOpen ? (
                <motion.div
                  key="text-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h1 className="text-3xl md:text-4xl font-semibold mb-6 tracking-wide text-white drop-shadow-md">
                    Special Delivery For You
                  </h1>
                  <p className="text-white/90 mb-10 text-lg font-light">คุณมี 1 ข้อความใหม่ที่ยังไม่ได้อ่าน</p>
                  <button
                    onClick={() => setShowPasswordModal(true)}
                    className="px-10 py-4 rounded-full bg-white text-[#E29578] font-bold tracking-wider shadow-xl hover:bg-[#fff5f0] hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
                  >
                    <span className="group-hover:mr-2 transition-all">แตะเพื่อเปิดซอง</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">✨</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="text-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-white"
                >
                  <h2 className="text-2xl font-medium mb-2 drop-shadow-sm">กำลังเปิดของขวัญ...</h2>
                  <div className="flex gap-1 justify-center mt-4">
                    {[0, 0.2, 0.4].map((delay) => (
                      <motion.div
                        key={delay}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, delay }}
                        className="w-2 h-2 bg-white rounded-full"
                      ></motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showPasswordModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
                  onClick={() => setShowPasswordModal(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center relative overflow-hidden"
                  >
                    <div className="text-4xl mb-4 mt-2">🔒</div>
                    <h3 className="text-2xl font-bold text-[#5C4D42] mb-2">ใส่รหัสลับ</h3>
                    <p className="text-[#a89f91] mb-6 font-medium text-sm">กรุณาใส่รหัสลับเพื่อเปิดซองจดหมาย 💌</p>

                    <div className="flex justify-center gap-2 mb-6">
                      {codeSlots.map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-10 h-12 rounded-xl border-2 flex items-center justify-center text-2xl font-semibold ${
                            passwordInput[idx]
                              ? "border-[#E29578] bg-[#fde2d6] text-[#E29578]"
                              : "border-[#e0d4c8] bg-[#FAF9F6] text-[#c8beb3]"
                          }`}
                        >
                          {passwordInput[idx] ? "•" : ""}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {keypadLayout.flat().map((value, idx) => {
                        const isAction = value === "del" || value === "ok";
                        const disabled = value === "ok" && isConfirmDisabled;
                        return (
                          <button
                            key={`${value}-${idx}`}
                            type="button"
                            onClick={() => {
                              if (value === "ok" && disabled) return;
                              handleKeypadPress(value);
                            }}
                            className={`py-4 rounded-2xl text-xl font-bold transition-all shadow-sm border ${
                              value === "ok"
                                ? disabled
                                  ? "bg-[#fbdcd0] text-white border-[#fbc5b1] opacity-60 cursor-not-allowed"
                                  : "bg-[#E29578] text-white border-[#d67d60] hover:bg-[#d67d60]"
                                : value === "del"
                                  ? "bg-[#FAF9F6] text-[#5C4D42] border-[#e0d4c8] hover:bg-[#f0ece6]"
                                  : "bg-white text-[#5C4D42] border-[#f0ece6] hover:border-[#E29578]"
                            }`}
                          >
                            {renderKeyLabel(value)}
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence>
                      {(passwordError || passwordHint) && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-red-400 text-sm mt-4 font-medium"
                        >
                          {passwordHint || "รหัสผ่านไม่ถูกต้อง ลองอีกครั้งนะ 🥺"}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="surprise"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col items-center px-4 py-10 w-full max-w-md mx-auto z-10 overflow-y-auto gap-8"
            style={{ minHeight: "100dvh" }}
          >
            <motion.h1
              initial={{ scale: 0.8, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="text-3xl sm:text-4xl font-bold text-[#E29578] tracking-wide text-center drop-shadow-sm"
            >
              Happy Birthday!
            </motion.h1>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 100, damping: 12 }}
              className="relative w-full flex justify-center items-center"
            >
              <div className="bg-white p-4 pb-10 rounded-[2.5rem] shadow-[0_20px_60px_rgba(92,77,66,0.2)] border border-[#f3ebe1] relative max-w-sm w-full">
                <div className="w-full aspect-[3/4] overflow-hidden rounded-3xl bg-[#FAF9F6] relative border-[6px] border-[#fde2d6]">
                  <img
                    src={memoryPhoto}
                    alt="Favorite memory"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute -top-4 left-6 rotate-[-6deg] bg-[#fde2d6] text-[#5C4D42] px-4 py-1 rounded-full text-sm font-semibold shadow">
                    My Favorite Person
                  </div>
                </div>
                <p className="mt-6 text-center text-[#8a7f71] text-base font-medium tracking-wide">
                  อยู่เป็นความสุขของกันและกันไปนานๆ นะ 💞
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="text-center w-full max-w-sm"
            >
              <ScratchCard
                text={birthdayMessage}
                onScratchComplete={handleScratchComplete}
              />
            </motion.div>

            <div className="pb-4" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGiftPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#5c4d42]/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={handleGiftClaim}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-xs w-full rounded-3xl p-8 text-center shadow-2xl border border-[#fde2d6]"
            >
              <p className="text-xl font-semibold text-[#5C4D42] mb-3">ยินดีด้วย! 🎉</p>
              <p className="text-[#8a7f71] mb-6 font-medium leading-relaxed">
                ยินดีด้วยคุณได้รับของขวัญ 1 ชิ้น
              </p>
              <button
                onClick={handleGiftClaim}
                className="w-full py-3 rounded-2xl bg-[#E29578] text-white font-bold text-lg shadow-md hover:bg-[#d67d60] transition-colors"
              >
                รับของขวัญ
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPunOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-2 sm:p-6"
            onClick={closePunOverlay}
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-gradient-to-b from-white/90 to-white/60 rounded-[2.5rem] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.5)]"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 0 }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "loop" }}
                className="absolute inset-0 border-4 border-[#fde2d6] rounded-[2.5rem]"
              />
              <div className="absolute top-6 left-1/2 -translate-x-1/2 text-4xl sm:text-5xl drop-shadow-lg">
                😲✨
              </div>
              <motion.img
                src={punPhoto}
                alt="Surprise"
                className="w-full h-full object-cover"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, repeatType: "mirror", repeat: Infinity }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 text-center">
                <p className="text-white text-2xl font-bold mb-4">จุ้บแล้วต้องรับไปทั้งใจเลยนะ 💘</p>
                <button
                  onClick={closePunOverlay}
                  className="px-6 py-3 bg-white/90 text-[#E29578] font-semibold rounded-full shadow-lg hover:bg-white transition-colors"
                >
                  เขินแล้ว ปิดได้เลยย 😳
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
