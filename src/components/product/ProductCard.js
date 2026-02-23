import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { IoAdd, IoRemove } from "react-icons/io5";
import useTranslation from "next-translate/useTranslation";
import { useRouter } from "next/router";

//internal import
import Price from "@components/common/Price";
import Stock from "@components/common/Stock";
import { notifyError } from "@utils/toast";
import useAddToCart from "@hooks/useAddToCart";
import useGetSetting from "@hooks/useGetSetting";
import Discount from "@components/common/Discount";
import useUtilsFunction from "@hooks/useUtilsFunction";
import ProductModal from "@components/modal/ProductModal";
import ImageWithFallback from "@components/common/ImageWithFallBack";
import { handleLogEvent } from "@lib/analytics";

const ProductCard = ({ product, attributes }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const { handleIncreaseQuantity, handleDecreaseQuantity, handleAddItem, setItem, item } = useAddToCart();
  const { globalSetting, storeCustomizationSetting } = useGetSetting();
  const { currency, getNumber, getNumberTwo, showingTranslateValue } = useUtilsFunction();

  const [modalOpen, setModalOpen] = useState(false);

  const handleProductClick = (product) => {
    if (product?.slug) {
      router.push(`/product/${product?.slug}`);
      handleLogEvent("product", `opened ${product?.title?.en} product`);
    }
  };

  return (
    <>
      <ProductModal
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        product={product}
        currency={currency}
        attributes={attributes}
      />
      <div className="group glass-card card-3d rounded-xl relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,245,255,0.15)]">
        {/* Animated border glow on hover */}
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.1), rgba(191,90,242,0.1))', zIndex: 0 }}></div>

        <div
          onClick={() => handleProductClick(product)}
          className="relative cursor-pointer inline-block overflow-hidden"
          style={{ zIndex: 1 }}
        >
          {product.image[0] ? (
            <ImageWithFallback
              src={product?.image[0]}
              alt="product"
              width={210}
              height={210}
              className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
            />
          ) : (
            <Image
              src="https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png"
              fill
              style={{ objectFit: "contain" }}
              sizes="100%"
              alt="product"
              className="object-contain p-4 transition-all duration-500 group-hover:scale-110"
            />
          )}
          <div className="absolute top-3 right-0">
            <Discount product={product} />
          </div>
        </div>

        <div className="px-3 lg:px-4 pb-2 overflow-hidden relative" style={{ zIndex: 1 }}>
          <div className="relative mb-1">
            <span className="text-gray-400 font-sans text-xs d-block mb-1">
              <Stock product={product} />
            </span>
            <h2 className="text-gray-200 mb-0 font-sans text-[13px] font-medium line-clamp-2 group-hover:text-neon-cyan transition-colors">
              <span>{showingTranslateValue(product?.title)}</span>
            </h2>
          </div>
          <div className="flex justify-between items-center text-heading text-sm sm:text-base space-s-2 md:text-base lg:text-xl">
            <Price
              card
              product={product}
              currency={currency}
              price={getNumberTwo(product?.prices?.price)}
              originalPrice={getNumberTwo(product?.prices?.originalPrice)}
            />

            {globalSetting?.status === "show" && (
              <>
                {product?.quantity < 1 || product?.stock === "out-of-stock" ? (
                  <span className="text-xs sm:text-sm text-red-400 font-bold pb-1">
                    {t("common:out-of-stock")}
                  </span>
                ) : product?.variants?.length > 0 ? (
                  <button
                    onClick={() => handleProductClick(product)}
                    aria-label="cart"
                    className="h-9 w-9 flex items-center justify-center border border-dark-500 rounded-full text-neon-cyan text-lg hover:bg-neon-cyan hover:text-dark-900 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,245,255,0.3)]"
                  >
                    <span className="text-xl">
                      <IoAdd />
                    </span>
                  </button>
                ) : (
                  <>
                    {item?.id === product?._id ? (
                      <div>
                        <div className="flex items-center justify-center border border-dark-500 rounded-full overflow-hidden">
                          <button
                            onClick={() => handleDecreaseQuantity(product)}
                            aria-label="decrease"
                            className="flex-shrink-0 inline-flex items-center justify-center leading-none rounded-full w-6 h-6 text-xs text-gray-300 hover:text-neon-cyan transition-colors"
                          >
                            <IoRemove />
                          </button>
                          <p className="text-xs text-gray-200 px-1 font-semibold">
                            {item.quantity}
                          </p>
                          <button
                            onClick={() => handleIncreaseQuantity(product)}
                            aria-label="increase"
                            className="flex-shrink-0 inline-flex items-center justify-center leading-none rounded-full w-6 h-6 text-xs text-neon-cyan transition-colors hover:text-neon-purple"
                          >
                            <IoAdd />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAddItem(product)}
                        aria-label="cart"
                        className="h-9 w-9 flex items-center justify-center border border-dark-500 rounded-full text-neon-cyan text-lg hover:bg-neon-cyan hover:text-dark-900 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,245,255,0.3)]"
                      >
                        <span className="text-xl">
                          <IoAdd />
                        </span>
                      </button>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default dynamic(() => Promise.resolve(ProductCard), { ssr: false });
