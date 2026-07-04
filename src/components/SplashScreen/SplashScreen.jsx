function SplashScreen() {
  return (
    <div className="orbitflow-splash fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="orbitflow-splash__content flex flex-col items-center text-center">
        <div className="orbitflow-splash__mark relative flex h-[104px] w-[104px] items-center justify-center">
          <div className="orbitflow-splash__glow absolute inset-0 rounded-full bg-[#3156e7]" />
          <div className="orbitflow-splash__plate relative flex h-[88px] w-[88px] items-center justify-center rounded-[28px] bg-white shadow-[0_24px_70px_rgba(17,24,39,0.08)] ring-1 ring-gray-950/[0.04]">
            <img
              alt="OrbitFlow"
              className="orbitflow-splash__logo h-auto w-[72px]"
              src="/favicon.svg"
            />
          </div>
        </div>
        <p className="orbitflow-splash__title mt-5 text-[34px] font-bold leading-none text-[#111827]">
          OrbitFlow
        </p>
        <p className="orbitflow-splash__subtitle mt-3 text-base font-normal leading-6 text-[#6B7280]">
          Workflow Platform
        </p>
      </div>

      <style>{`
        .orbitflow-splash {
          pointer-events: none;
          animation: orbitflowSplashExit 520ms cubic-bezier(0.22, 1, 0.36, 1) 1780ms forwards;
          will-change: opacity;
        }

        .orbitflow-splash__content {
          animation: orbitflowSplashSettle 1800ms cubic-bezier(0.16, 1, 0.3, 1) 100ms both;
          will-change: transform;
        }

        .orbitflow-splash__mark {
          opacity: 0;
          transform: translateY(8px) scale(0.9);
          animation: orbitflowSplashLogo 780ms cubic-bezier(0.16, 1, 0.3, 1) 100ms forwards;
          will-change: opacity, transform;
        }

        .orbitflow-splash__glow {
          opacity: 0.12;
          filter: blur(28px);
          transform: scale(0.72);
          animation: orbitflowSplashGlow 1100ms cubic-bezier(0.16, 1, 0.3, 1) 120ms forwards;
          will-change: transform, opacity;
        }

        .orbitflow-splash__plate {
          animation: orbitflowSplashPlate 1200ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both;
          will-change: transform, box-shadow;
        }

        .orbitflow-splash__logo {
          display: block;
        }

        .orbitflow-splash__title {
          opacity: 0;
          transform: translateY(8px);
          animation: orbitflowSplashText 640ms cubic-bezier(0.16, 1, 0.3, 1) 300ms forwards;
          will-change: opacity, transform;
        }

        .orbitflow-splash__subtitle {
          opacity: 0;
          transform: translateY(8px);
          animation: orbitflowSplashText 640ms cubic-bezier(0.16, 1, 0.3, 1) 450ms forwards;
          will-change: opacity, transform;
        }

        @keyframes orbitflowSplashLogo {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.9);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes orbitflowSplashText {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes orbitflowSplashGlow {
          0% {
            opacity: 0;
            transform: scale(0.72);
          }

          55% {
            opacity: 0.12;
          }

          to {
            opacity: 0.12;
            transform: scale(1);
          }
        }

        @keyframes orbitflowSplashPlate {
          0% {
            transform: scale(0.98);
            box-shadow: 0 18px 50px rgba(17, 24, 39, 0.06);
          }

          to {
            transform: scale(1);
            box-shadow: 0 24px 70px rgba(17, 24, 39, 0.08);
          }
        }

        @keyframes orbitflowSplashSettle {
          to {
            transform: translateY(-3px);
          }
        }

        @keyframes orbitflowSplashExit {
          to {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default SplashScreen;
