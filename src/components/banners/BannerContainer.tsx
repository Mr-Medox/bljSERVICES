"use client";

import { useEffect, useState } from "react";
import TopBanner from "./TopBanner";
import SectionPromoBanner from "./SectionPromoBanner";
import { Banner } from "@/lib/types/admin";
import { bannersApi } from "@/lib/api/banners";

interface BannerContainerProps {
  type: 'top' | 'section';
  language?: 'en' | 'fr';
}

export default function BannerContainer({ type, language = 'en' }: BannerContainerProps) {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await bannersApi.getActive({ banner_type: type });
        
        // Filter banners that are currently valid based on date range
        const now = new Date();
        const validBanners = data.filter(banner => {
          const startDate = banner.start_date ? new Date(banner.start_date) : null;
          const endDate = banner.end_date ? new Date(banner.end_date) : null;
          
          if (startDate && now < startDate) return false;
          if (endDate && now > endDate) return false;
          
          return true;
        });
        
        // Sort by position
        validBanners.sort((a, b) => a.position - b.position);
        
        setBanners(validBanners);
      } catch (error) {
        console.error('Failed to fetch banners:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, [type]);

  if (loading || banners.length === 0) return null;

  return (
    <>
      {banners.map((banner) => (
        type === 'top' ? (
          <TopBanner key={banner.id} banner={banner} language={language} />
        ) : (
          <SectionPromoBanner key={banner.id} banner={banner} language={language} />
        )
      ))}
    </>
  );
}
