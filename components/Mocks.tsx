import Image from "next/image";
import { art, photos, students } from "@/lib/site";

export function DelayNotice({ window = "07:20 – 07:40", crop = false }: { window?: string; crop?: boolean }) {
  if (crop) {
    // Match Figma: the 420px notice sits low and runs past the left, right and
    // bottom edges of the white image area, so it is clipped there.
    return (
      <div className="relative h-full w-full overflow-hidden bg-white">
        <div className="absolute left-[69px] top-[48px] w-[420px] rounded-[20px] bg-white px-5 py-[18px] shadow-card md:top-[45px]">
          <DelayNoticeBody window={window} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full items-center justify-center bg-[#fcf9f6] p-4">
      <div className="w-full max-w-[420px] rounded-[20px] bg-white px-5 py-[18px] shadow-card">
        <DelayNoticeBody window={window} />
      </div>
    </div>
  );
}

function DelayNoticeBody({ window }: { window: string }) {
  return (
    <>
        <p className="flex items-center gap-2 text-[15px] font-semibold leading-5 text-ink">
          <span className="h-2.5 w-2.5 rounded-full bg-ultramarine" aria-hidden />
          Route 7 is running 12 min late
        </p>
        <p className="mt-1 text-[13px] leading-[19px] text-body">Traffic on the main road. Parents on this route have been told</p>
        <div className="my-3 h-px bg-[#e4e8f0]" />
        <p className="flex justify-between text-sm leading-5">
          <span className="text-body">Parents notified</span>
          <span className="font-semibold text-verified">34 of 34</span>
        </p>
        <p className="mt-2 flex justify-between text-sm leading-5">
          <span className="text-body">New arrival window</span>
          <span className="font-semibold text-ink">{window}</span>
        </p>
    </>
  );
}

export function TripReport() {
  return (
    <div className="flex h-full items-center justify-center bg-[#fcf9f6] p-6">
      <div className="w-full max-w-[460px] rounded-[20px] bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[15px] font-semibold text-ink">Trip report · Route 7</p>
          <span className="rounded-full bg-[#f7f5f1] px-5 py-2 text-sm font-medium text-ink">Export</span>
        </div>
        <div className="my-3 h-px bg-[#e4e8f0]" />
        <div className="grid grid-cols-2 gap-3">
          <p>
            <span className="block text-sm text-body">Students boarded</span>
            <span className="mt-1 block font-semibold text-ink">34 of 34</span>
          </p>
          <p>
            <span className="block text-sm text-body">Arrived at school</span>
            <span className="mt-1 block font-semibold text-ink">07:15 AM</span>
          </p>
          <p>
            <span className="block text-sm text-body">Incidents logged</span>
            <span className="mt-1 block font-semibold text-ink">0</span>
          </p>
          <p>
            <span className="block text-sm text-body">Driver</span>
            <span className="mt-1 block font-semibold text-ink">Joy Martin</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function PhoneTrip() {
  return (
    <div className="mx-auto w-[250px] rounded-[32px] bg-ink p-2.5 shadow-card">
      <div className="overflow-hidden rounded-3xl bg-white">
        <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-semibold">
          <span>9:41</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art.phoneStatus} alt="" className="h-[11px] w-auto" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art.timelineStrip} alt="" className="mx-auto mt-2 h-10 w-[80%]" />
        <div className="px-4 pb-4">
          <p className="display mt-2 text-xl leading-6 text-ink">Morning run on Route 7 completed!</p>
          <p className="text-xs text-body">Bus 07 · 6 of 6 dropped off</p>
          <ul className="mt-3 space-y-2">
            {students.map((student) => (
              <li key={student.name} className="flex items-center gap-2">
                <Image src={student.src} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
                <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">{student.name}</span>
                <span className="text-right">
                  <span className="block rounded-full bg-[#e3e9ff] px-2.5 py-0.5 text-[11px] font-medium text-blue">Dropped-off</span>
                  {student.time ? <span className="mt-0.5 block text-[11px] text-body">{student.time}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-full bg-blue py-2.5 text-center text-sm font-medium text-white">Got it</p>
        </div>
      </div>
    </div>
  );
}

export function LivePhone({ className = "" }: { className?: string }) {
  return (
    <Image
      src={photos.phone}
      alt="Yuttle parent app showing a live school trip"
      width={250}
      height={435}
      className={`mx-auto w-[220px] max-w-full ${className}`}
    />
  );
}
