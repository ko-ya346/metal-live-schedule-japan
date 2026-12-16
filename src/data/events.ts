        status: "scheduled",
        candidateCreatedAt: "2026-12-15",
        publishedAt: "2026-12-15",
        updatedAt: "2026-12-15",
    },
    {
        id: "sabbrabells-2026-12-18-a645e3a2-3fcdd984",
        artists: [
            "SABBRABELLS",
            "JUNYA project",
        ],
        tourName: "Revive the Vibe.",
        date: "2026-12-18",
        prefecture: "東京都",
        venue: "新宿 LOFT",
        genres: [
            "Heavy Metal",
        ],
        isInternational: false,
        ticketUrl: "https://eplus.jp/sf/detail/4569770001-P0030001P021001",
        imageUrl: null,
        officialUrl: null,
        status: "scheduled",
        candidateCreatedAt: "2026-12-17",
        publishedAt: "2026-12-17",
        updatedAt: "2026-12-17",
    },
];

export const publishedEvents = realEvents;

export const events =
    process.env.NODE_ENV === "production"
        ? realEvents
        : [...sampleEvents, ...realEvents];