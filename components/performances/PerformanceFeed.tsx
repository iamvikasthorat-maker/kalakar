"use client";

import { useEffect, useRef } from "react";

import PerformanceActions from "./PerformanceActions";
import PerformanceArtistRow from "./PerformanceArtistRow";
import PerformanceMeta from "./PerformanceMeta";

interface Performance {
  id: string;
  title: string;
  description: string | null;
  category: string;
  videoUrl: string;
  views: number;

  _count: {
    likes: number;
    savedBy: number;
  };

  likes: {
    id: string;
  }[];

  savedBy: {
    id: string;
  }[];

  artist: {
    id: string;
    stageName: string | null;
    verified: boolean;
    city: string;
    profileImage: string | null;

    user: {
      name: string | null;
    };

    category: {
      name: string;
    };

    followers: {
      id: string;
    }[];

    _count: {
      followers: number;
    };
  };
}

interface Props {
  performances: Performance[];
}

export default function PerformanceFeed({
  performances,
}: Props) {
  const videoRefs =
    useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video =
              entry.target as HTMLVideoElement;

            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        {
          threshold: 0.75,
        }
      );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-[calc(100vh-80px)] overflow-y-auto snap-y snap-mandatory">
      {performances.map(
        (performance, index) => (
          <section
            key={performance.id}
            className="relative flex h-[calc(100vh-80px)] snap-start items-center justify-center bg-black"
          >
            <video
              ref={(el) => {
                videoRefs.current[index] =
                  el;
              }}
              src={performance.videoUrl}
              muted
              loop
              playsInline
              controls
              className="h-full w-full object-contain"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black via-black/70 to-transparent" />

            {/* Right Actions */}

            <PerformanceActions
              performanceId={
                performance.id
              }
              views={performance.views}
              likeCount={
                performance._count.likes
              }
              liked={
                performance.likes.length > 0
              }
              saveCount={
                performance._count.savedBy
              }
              saved={
                performance.savedBy.length > 0
              }
            />

            {/* Bottom Content */}

            <div className="absolute bottom-6 left-6 right-24 z-20">

              <PerformanceArtistRow
                artist={{
                  ...performance.artist,

                  following:
                    performance.artist
                      .followers.length > 0,

                  followerCount:
                    performance.artist
                      ._count.followers,
                }}
              />

              <PerformanceMeta
                title={performance.title}
                category={performance.category}
                description={
                  performance.description
                }
              />

            </div>
          </section>
        )
      )}
    </div>
  );
}