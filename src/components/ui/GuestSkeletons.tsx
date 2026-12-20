import type { CSSProperties } from "react";

type SkeletonBlockProps = {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  className?: string;
};

function SkeletonBlock({ width, height, className = "" }: SkeletonBlockProps) {
  return (
    <span
      aria-hidden="true"
      className={`guest-skeleton__block ${className}`}
      style={{ width, height }}
    />
  );
}

function LoadingStatus({ label }: { label: string }) {
  return <p className="guest-skeleton__status" role="status">{label}</p>;
}

export function RestaurantSkeleton() {
  return (
    <>
      <LoadingStatus label="Loading restaurant…" />
      <main className="venue-page guest-skeleton venue-skeleton" aria-busy="true">
        <div aria-hidden="true">
          <section className="venue-page__hero">
            <SkeletonBlock className="venue-page__hero-image guest-skeleton__image" />
            <div className="venue-page__hero-copy">
              <div className="venue-skeleton__hero-content">
                <div className="venue-skeleton__title">
                  <SkeletonBlock width="94%" />
                  <SkeletonBlock width="68%" />
                </div>
                <div className="venue-page__tags">
                  <SkeletonBlock width={78} height={32} />
                  <SkeletonBlock width={67} height={32} />
                  <SkeletonBlock width={88} height={32} />
                </div>
                <div className="venue-page__explore">
                  <SkeletonBlock width={82} height={12} />
                  <SkeletonBlock width={14} height={12} />
                </div>
              </div>
            </div>
          </section>

          <section className="venue-page__intro container">
            <div className="venue-skeleton__intro">
              <SkeletonBlock />
              <SkeletonBlock width="92%" />
              <SkeletonBlock width="76%" />
              <SkeletonBlock className="venue-skeleton__mobile-line" width="96%" />
              <SkeletonBlock className="venue-skeleton__mobile-line" width="58%" />
            </div>
          </section>

          <section className="venue-page__menus">
            <div className="container">
              <div className="venue-page__section-heading">
                <SkeletonBlock className="venue-skeleton__heading" width="min(145px, 42%)" />
                <SkeletonBlock width={56} height={12} />
              </div>
              <div className="venue-page__menu-grid">
                {[0, 1].map((index) => (
                  <div className="venue-page__menu-card" key={index}>
                    <SkeletonBlock className="venue-page__menu-image guest-skeleton__image" />
                    <div className="venue-page__menu-copy">
                      <div className="venue-skeleton__card-title">
                        <SkeletonBlock width={index === 0 ? "90%" : "75%"} height={29} />
                        <SkeletonBlock width="54%" height={29} />
                      </div>
                      <div className="guest-skeleton__lines">
                        <SkeletonBlock height={12} />
                        <SkeletonBlock width="91%" height={12} />
                        <SkeletonBlock width="65%" height={12} />
                      </div>
                      <strong><SkeletonBlock width={78} height={11} /><SkeletonBlock width={18} height={18} /></strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="venue-page__visit">
            <div className="container venue-page__visit-inner">
              <div className="venue-skeleton__visit-title">
                <SkeletonBlock width="95%" />
                <SkeletonBlock width="65%" />
              </div>
              <div className="venue-page__visit-details">
                {["80%", "52%", "68%"].map((width) => (
                  <p key={width}>
                    <SkeletonBlock width={20} height={20} />
                    <SkeletonBlock width={width} height={14} />
                  </p>
                ))}
              </div>
            </div>
          </section>
          <footer className="venue-page__footer">
            <div className="container"><SkeletonBlock width={175} height={15} /></div>
          </footer>
        </div>
      </main>
    </>
  );
}

function MenuItemSkeleton({ hasTag = false }: { hasTag?: boolean }) {
  return (
    <div className="menu-item">
      <div className="menu-item__content">
        <div className="menu-item__header">
          <SkeletonBlock className="menu-skeleton__item-name" height={16} />
          <SkeletonBlock width={53} height={15} />
        </div>
        <div className="menu-item__description guest-skeleton__lines">
          <SkeletonBlock width="92%" height={12} />
          <SkeletonBlock className="menu-skeleton__mobile-line" width="70%" height={12} />
        </div>
        <div className="menu-item__meta">
          <div className="dietary-icons">
            <SkeletonBlock className="dietary-icon" />
          </div>
          <div className="item-details">
            <SkeletonBlock width={54} height={12} />
            <SkeletonBlock width={47} height={12} />
          </div>
        </div>
        <div className="allergens"><SkeletonBlock width={117} height={10} /></div>
        {hasTag && <div className="item-tags"><SkeletonBlock width={83} height={20} /></div>}
      </div>
      <SkeletonBlock className="menu-item__image guest-skeleton__image" />
    </div>
  );
}

export function MenuSkeleton() {
  return (
    <>
      <LoadingStatus label="Loading menu…" />
      <div className="menu-page guest-skeleton menu-skeleton" aria-busy="true">
        <div aria-hidden="true">
          <header className="menu-header">
            <div className="container">
              <div className="back-button"><SkeletonBlock width={20} height={20} /><SkeletonBlock width={152} height={12} /></div>
              <div className="menu-header__content">
                <div className="menu-header__title"><SkeletonBlock width="min(340px, 82%)" /></div>
                <div className="menu-header__description guest-skeleton__lines">
                  <SkeletonBlock width="94%" height={15} />
                  <SkeletonBlock width="64%" height={15} />
                </div>
              </div>
            </div>
          </header>

          <nav className="menu-nav">
            <div className="container">
              <div className="menu-nav__list">
                <div className="menu-nav__item active"><SkeletonBlock width={40} height={13} /></div>
                <div className="menu-nav__item"><SkeletonBlock width={48} height={13} /></div>
              </div>
            </div>
          </nav>

          <main className="menu-content">
            <div className="container">
              <section className="menu-section active">
                <div className="menu-section__header">
                  <div className="menu-section__title"><SkeletonBlock width="min(120px, 44%)" height={29} /></div>
                  <div className="menu-section__description"><SkeletonBlock width="min(420px, 92%)" height={13} /></div>
                </div>
                {[0, 1].map((index) => (
                  <div className="menu-category" key={index}>
                    <div className="menu-category__header">
                      <div className="menu-category__title"><SkeletonBlock width="min(155px, 55%)" height={19} /></div>
                      <div className="menu-category__description"><SkeletonBlock width="min(315px, 88%)" height={12} /></div>
                    </div>
                    <div className="menu-items">
                      <MenuItemSkeleton hasTag={index === 0} />
                      <MenuItemSkeleton />
                      {index === 0 && <MenuItemSkeleton />}
                    </div>
                  </div>
                ))}
              </section>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export function RestaurantDirectorySkeleton() {
  return (
    <>
      <LoadingStatus label="Loading restaurants…" />
      <div className="restaurant-directory__grid guest-skeleton directory-skeleton" aria-busy="true" aria-hidden="true">
        {[0, 1, 2, 3].map((index) => (
          <div className="restaurant-directory__card" key={index}>
            <SkeletonBlock className="restaurant-directory__image guest-skeleton__image" />
            <div className="restaurant-directory__card-body">
              <div className="restaurant-directory__meta"><SkeletonBlock width={110} height={11} /><SkeletonBlock width={40} height={11} /></div>
              <div className="directory-skeleton__title"><SkeletonBlock width="76%" height={32} /></div>
              <div className="guest-skeleton__lines"><SkeletonBlock height={13} /><SkeletonBlock width="89%" height={13} /><SkeletonBlock width="62%" height={13} /></div>
              <div className="restaurant-directory__card-bottom">
                <SkeletonBlock width={95} height={13} />
                <strong><SkeletonBlock width={103} height={12} /><SkeletonBlock width={17} height={17} /></strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
