import React from 'react';
import { ArrowLeft, ArrowRight, Images } from 'lucide-react';

interface StudentHubLandingPageProps {
  onSubmitIdea: () => void;
}

const hackathonPhotos = [
  { src: '/hackathon-moments/photo-01.jpeg', alt: 'A speaker presenting from the podium at the hackathon.' },
  { src: '/hackathon-moments/photo-05.jpeg', alt: 'A student team and mentors gather for a group photo.' },
  { src: '/hackathon-moments/photo-17.jpeg', alt: 'A participant speaks to the audience beside the podium.' },
  { src: '/hackathon-moments/photo-24.jpeg', alt: 'Students fill the auditorium, viewed along the center aisle.' },
  { src: '/hackathon-moments/photo-25.jpeg', alt: 'Two speakers stand together at the event podium.' },
  { src: '/hackathon-moments/photo-29.jpeg', alt: 'An attendee looks toward the seated audience from the back of the room.' },
  { src: '/hackathon-moments/photo-33.jpeg', alt: 'A presenter stands behind the podium in the auditorium.' },
  { src: '/hackathon-moments/photo-34.jpeg', alt: 'A presenter addresses the audience from a laptop at the front of the room.' },
  { src: '/hackathon-moments/photo-37.jpeg', alt: 'A presenter looks across the audience from the front of the auditorium.' },
  { src: '/hackathon-moments/photo-41.jpeg', alt: 'A vertical view down the auditorium aisle between rows of students.' },
  { src: '/hackathon-moments/photo-42.jpeg', alt: 'The audience watches a presentation from the back of the auditorium.' },
  { src: '/hackathon-moments/photo-43.jpeg', alt: 'Students listen to a presentation from the side of the auditorium.' },
  { src: '/hackathon-moments/photo-46.jpeg', alt: 'A side view of students gathered for the hackathon session.' },
  { src: '/hackathon-moments/photo-47.jpeg', alt: 'Students seated together during a presentation.' },
  { src: '/hackathon-moments/photo-49.jpeg', alt: 'A wide view of the full auditorium during the hackathon.' },
];

export const StudentHubLandingPage: React.FC<StudentHubLandingPageProps> = () => {
  const [momentsOpen, setMomentsOpen] = React.useState(false);

  return (
  <main className="bg-[#F8FAFC]">
    <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        {!momentsOpen ? (
          <button
            type="button"
            onClick={() => setMomentsOpen(true)}
            className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_24px_70px_-38px_rgba(7,27,58,0.5)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_80px_-38px_rgba(7,27,58,0.62)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#392EDB]"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#071B3A]">
              <img
                src="/hackathon-moments/cover-auditorium.jpeg"
                alt="A speaker stands in the center aisle facing a full auditorium at Dhaanish Chennai."
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/90 via-[#071B3A]/15 to-[#071B3A]/25" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 sm:p-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#071B3A]/45 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
                  <Images className="h-4 w-4" /> Student Innovation Hub
                </span>
                <span className="rounded-full border border-white/30 bg-[#071B3A]/45 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm sm:text-xs">
                  Dhaanish Chennai
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100 sm:text-sm">36 hours to imagine what comes next</p>
                <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">Agentic AI Hackathon</h2>
                <p className="mt-2 text-sm font-medium text-white/85 sm:text-base">Think. Build. Innovate.</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 border-t border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 sm:py-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#392EDB]">A 36-hour Agentic AI building hackathon</p>
                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                  Student teams came together at Dhaanish Chennai to design, build, and test AI agents.
                </p>
              </div>
              <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-[#392EDB] px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#4B42EC] sm:self-auto">
                Explore the moments <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        ) : (
          <>
            <div className="mb-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#392EDB]">36-Hour Hackathon</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Hackathon Moments</h2>
                <p className="mt-2 leading-7 text-slate-600">A look back at the people, presentations, and shared work from our hackathon.</p>
              </div>
              <button
                type="button"
                onClick={() => setMomentsOpen(false)}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#392EDB]"
              >
                <ArrowLeft className="h-4 w-4" /> Back to cover
              </button>
            </div>
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
              {hackathonPhotos.map(({ src, alt }) => (
                <figure key={src} className="mb-5 break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
                  <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
                </figure>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  </main>
  );
};
