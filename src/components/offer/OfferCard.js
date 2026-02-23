import React from "react";

//internal import
import Coupon from "@components/coupon/Coupon";
import useGetSetting from "@hooks/useGetSetting";
import useUtilsFunction from "@hooks/useUtilsFunction";

const OfferCard = () => {
  const { storeCustomizationSetting } = useGetSetting();
  const { showingTranslateValue } = useUtilsFunction();

  return (
    <div className="w-full group">
      <div className="glass-card h-full border-2 border-neon-purple/40 transition duration-150 ease-linear transform group-hover:border-neon-cyan/60 rounded-xl shadow-lg group-hover:shadow-[0_0_30px_rgba(191,90,242,0.15)]">
        <div className="bg-gradient-to-r from-neon-purple/20 to-neon-cyan/10 text-gray-100 px-6 py-2 rounded-t-xl border-b border-dark-600 flex items-center justify-center">
          <h3 className="text-base font-serif font-medium">
            {showingTranslateValue(
              storeCustomizationSetting?.home?.discount_title
            )}
          </h3>
        </div>
        <div className="overflow-hidden">
          <Coupon couponInHome />
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
