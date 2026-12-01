"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="panel-empty">
          <h2 style={{ fontSize: 30 }}>مشکلی پیش آمد / Something went wrong</h2>
          <p>لطفاً دوباره تلاش کنید. · Please try again.</p>
          <button type="button" className="btn btn-gold" onClick={reset}>
            تلاش دوباره · Retry
          </button>
        </div>
      </div>
    </section>
  );
}
