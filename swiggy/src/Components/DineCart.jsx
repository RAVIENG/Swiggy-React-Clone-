export default function DineCart({ RestData }) {
  const info = RestData?.info;

  const imageUrl =
    "https://dineout-media-assets.swiggy.com/swiggy/image/upload/" +
    info?.mediaFiles?.[0]?.url;

  const preBookOffer = info?.offerInfoV3?.vendorOffer;
  const bankOffer = info?.customerOffer?.info?.description;
  const couponOffer = info?.offerInfoV3?.couponOffer?.title;

  return (
    <a
      href={RestData?.cta?.link || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="block min-w-[410px] max-w-[410px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
    >
      {/* Restaurant Image */}
      <div className="relative h-[235px]">
        <img
          src={imageUrl}
          alt={info?.name}
          className="h-full w-full object-cover"
        />

        {/* Restaurant Name and Rating */}
        <div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10">
          <h2 className="min-w-0 truncate text-xl font-extrabold text-white">
            {info?.name}
          </h2>

          <div className="ml-2 flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-1">
            <span className="text-green-700">★</span>
            <span className="font-bold text-gray-900">
              {info?.rating?.value}
            </span>
          </div>
        </div>
      </div>

      {/* Restaurant Details */}
      <div className="px-4 pb-4 pt-3">
        <div className="flex justify-between gap-3 text-[15px] text-gray-600">
          <p className="truncate">{info?.cuisines?.join(" • ")}</p>

          <p className="shrink-0">{info?.costForTwo}</p>
        </div>

        <div className="mt-2 flex justify-between gap-3 text-[15px] text-gray-600">
          <p className="truncate">
            {info?.locality}, {info?.locationInfo?.city?.name}
          </p>

          <p className="shrink-0">{info?.locationInfo?.distanceString}</p>
        </div>

        {/* Pre-booking Offer */}
        {preBookOffer && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#159f75] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#159f75]">
                %
              </span>

              <p className="truncate text-[15px] font-bold">
                {preBookOffer.title} {preBookOffer.subtitle}
              </p>
            </div>

            <span className="shrink-0 text-sm font-bold">
              {preBookOffer.subtext}
            </span>
          </div>
        )}

        {/* Bank Offer */}
        {bankOffer && (
          <div className="mt-3 rounded-xl bg-[#c9f7e9] px-3 py-3">
            <p className="text-[18px] font-medium text-[#159f75]">
              Up to 10% off with bank offers
            </p>
          </div>
        )}

        {/* Coupon Offer */}
        {couponOffer && (
          <p className="mt-4 text-[15px] font-medium text-[#51409a]">
            {couponOffer}
          </p>
        )}
      </div>
    </a>
  );
}
