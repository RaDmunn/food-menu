"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Flame,
  Leaf,
  Award,
  AlertTriangle,
  X,
} from "lucide-react";
import { MenuSkeleton } from "@/components/ui/GuestSkeletons";
import Image from "next/image";

interface MenuItem {
  name: string;
  description?: string;
  price: number;
  allergens?: string[];
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
  spicyLevel?: number;
  containsAlcohol?: boolean;
  calories?: number;
  preparationTime?: number;
  ingredients?: string[];
  images?: string[];
  status: string;
  isPopular?: boolean;
  isRecommended?: boolean;
  isNewItem?: boolean;
  tags?: string[];
}

interface MenuCategory {
  name: string;
  description?: string;
  items: MenuItem[];
  isActive: boolean;
  sortOrder?: number;
}

interface MenuSection {
  name: string;
  description?: string;
  categories: MenuCategory[];
  isActive: boolean;
  sortOrder?: number;
}

interface Menu {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  coverImage?: string;
  currency: string;
  restaurant: {
    _id: string;
    name: string;
    slug: string;
  };
  sections: MenuSection[];
  isActive: boolean;
}

type MenuResult = { route: string; menu: Menu | null; error: string | null };

export default function MenuPage() {
  const params = useParams();
  const router = useRouter();
  const [result, setResult] = useState<MenuResult | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; alt: string } | null>(null);
  const photoTrigger = useRef<HTMLButtonElement | null>(null);
  const closePhotoButton = useRef<HTMLButtonElement | null>(null);

  const restaurantSlug = params.restaurantSlug as string;
  const menuSlug = params.menuSlug as string;
  const route = `${restaurantSlug}/${menuSlug}`;

  useEffect(() => {
    if (!restaurantSlug || !menuSlug) return;
    const controller = new AbortController();
    const { signal } = controller;
    setSelectedPhoto(null);
    const fetchMenu = async () => {
      try {
        // Сначала получаем ресторан по slug
        const restaurantResponse = await fetch(
          `/api/restaurants/slug/${restaurantSlug}`, { signal }
        );
        if (!restaurantResponse.ok) {
          throw new Error("Restaurant not found");
        }
        const restaurantData = await restaurantResponse.json();

        // Проверяем статус ресторана - показываем только активные
        if (restaurantData.restaurant.status !== "active") {
          throw new Error("Restaurant not available");
        }

        // Затем получаем меню по slug
        const menuResponse = await fetch(
          `/api/menu/slug/${restaurantData.restaurant._id}/${menuSlug}`, { signal }
        );
        if (!menuResponse.ok) {
          throw new Error("Menu not found");
        }
        const menuData = await menuResponse.json();

        // Проверяем статус меню - показываем только активные
        if (!menuData.menu.isActive) {
          throw new Error("Menu not available");
        }

        if (signal.aborted) return;
        setResult({ route, menu: menuData.menu, error: null });

        // Устанавливаем первую активную секцию
        const firstActiveSection = menuData.menu.sections.find(
          (section: MenuSection) => section.isActive
        );
        setActiveSection(firstActiveSection?.name ?? "");
      } catch (err) {
        if (!signal.aborted) setResult({ route, menu: null, error: err instanceof Error ? err.message : "Failed to load menu" });
      }
    };

    fetchMenu();
    return () => controller.abort();
  }, [restaurantSlug, menuSlug, route]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closePhotoButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "Tab") {
        event.preventDefault();
        closePhotoButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      photoTrigger.current?.focus();
    };
  }, [selectedPhoto]);

  const getDietaryIcons = (item: MenuItem) => {
    const icons = [];
    if (item.isVegan) {
      icons.push(
        <span key="vegan" className="dietary-icon vegan" title="Vegan">
          <Leaf />
        </span>
      );
    } else if (item.isVegetarian) {
      icons.push(
        <span
          key="vegetarian"
          className="dietary-icon vegetarian"
          title="Vegetarian"
        >
          <Leaf />
        </span>
      );
    }
    if (item.isSpicy) {
      icons.push(
        <span
          key="spicy"
          className="dietary-icon spicy"
          title={`Spicy Level ${item.spicyLevel || 1}`}
        >
          <Flame />
        </span>
      );
    }
    if (item.isGlutenFree) {
      icons.push(
        <span
          key="gluten-free"
          className="dietary-icon gluten-free"
          title="Gluten Free"
        >
          <Award />
        </span>
      );
    }
    if (item.containsAlcohol) {
      icons.push(
        <span
          key="alcohol"
          className="dietary-icon alcohol"
          title="Contains Alcohol"
        >
          <AlertTriangle />
        </span>
      );
    }
    return icons;
  };

  const formatPrice = (price: number, currency: string) => {
    try { return new Intl.NumberFormat("en", { style: "currency", currency }).format(price); }
    catch { return `${price.toFixed(2)} ${currency}`; }
  };

  if (result?.route !== route) return <MenuSkeleton />;
  const { menu, error } = result;

  if (error || !menu) {
    return (
      <div className="menu-error">
        <div className="container">
          <h1>Menu Not Found</h1>
          <p>{error || "The menu you're looking for doesn't exist."}</p>
          <button
            onClick={() => router.push(`/${restaurantSlug}`)}
            className="btn-primary"
          >
            Back to Restaurant
          </button>
        </div>
      </div>
    );
  }

  const activeSections = menu.sections
    .filter((section) => section.isActive)
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  return (
    <div className="menu-page">
      <header className={`menu-header${menu.coverImage ? " menu-header--image" : ""}`}>
        {menu.coverImage && <div className="menu-header__photo"><Image src={menu.coverImage} alt="" fill priority sizes="100vw" /></div>}
        <div className="container">
          <button
            className="back-button"
            onClick={() => router.push(`/${restaurantSlug}`)}
          >
            <ArrowLeft size={20} />
            Back to {menu.restaurant.name}
          </button>

          <div className="menu-header__content">
            <h1 className="menu-header__title">{menu.name}</h1>
            {menu.description && (
              <p className="menu-header__description">{menu.description}</p>
            )}
          </div>
        </div>
      </header>

      {/* Navigation */}
      {activeSections.length > 1 && (
        <nav className="menu-nav">
          <div className="container">
            <div className="menu-nav__list">
              {activeSections.map((section) => (
                <button
                  key={section.name}
                  className={`menu-nav__item ${
                    activeSection === section.name ? "active" : ""
                  }`}
                  onClick={() => setActiveSection(section.name)}
                >
                  {section.name}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Menu Content */}
      <main className="menu-content">
        <div className="container">
          {activeSections.map((section) => (
            <section
              key={section.name}
              className={`menu-section ${
                activeSection === section.name ? "active" : ""
              }`}
            >
              <div className="menu-section__header">
                <h2 className="menu-section__title">{section.name}</h2>
                {section.description && (
                  <p className="menu-section__description">
                    {section.description}
                  </p>
                )}
              </div>

              {section.categories
                .filter((category) => category.isActive)
                .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
                .map((category) => (
                  <div key={category.name} className="menu-category">
                    <div className="menu-category__header">
                      <h3 className="menu-category__title">{category.name}</h3>
                      {category.description && (
                        <p className="menu-category__description">
                          {category.description}
                        </p>
                      )}
                    </div>

                    <div className="menu-items">
                      {category.items
                        .filter((item) => item.status === "available")
                        .map((item) => (
                          <div key={item.name} className="menu-item">
                            <div className="menu-item__content">
                              <div className="menu-item__header">
                                <h4 className="menu-item__name">
                                  {item.name}
                                  {item.isPopular && (
                                    <span className="item-badge popular">
                                      Popular
                                    </span>
                                  )}
                                  {item.isRecommended && (
                                    <span className="item-badge recommended">
                                      Chef's Choice
                                    </span>
                                  )}
                                  {item.isNewItem && (
                                    <span className="item-badge new">New</span>
                                  )}
                                </h4>
                                <div className="menu-item__price">
                                  {formatPrice(item.price, menu.currency)}
                                </div>
                              </div>

                              {item.description && (
                                <p className="menu-item__description">
                                  {item.description}
                                </p>
                              )}

                              <div className="menu-item__meta">
                                <div className="dietary-icons">
                                  {getDietaryIcons(item)}
                                </div>

                                <div className="item-details">
                                  {item.preparationTime && (
                                    <span className="prep-time">
                                      <Clock size={14} />
                                      {item.preparationTime}min
                                    </span>
                                  )}
                                  {item.calories && (
                                    <span className="calories">
                                      {item.calories} cal
                                    </span>
                                  )}
                                </div>
                              </div>

                              {item.allergens && item.allergens.length > 0 && (
                                <div className="allergens">
                                  <span className="allergens-label">
                                    Contains:
                                  </span>
                                  <span className="allergens-list">
                                    {item.allergens.join(", ")}
                                  </span>
                                </div>
                              )}

                              {item.tags && item.tags.length > 0 && (
                                <div className="item-tags">
                                  {item.tags.map((tag, tagIndex) => (
                                    <span key={tagIndex} className="item-tag">
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            {item.images && item.images[0] && (
                              <button type="button" className="menu-item__image" onClick={(event) => { photoTrigger.current = event.currentTarget; setSelectedPhoto({ src: item.images![0], alt: item.name }); }} aria-label={`View photo of ${item.name}`}>
                                <img src={item.images[0]} alt={item.name} />
                              </button>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
            </section>
          ))}
        </div>
      </main>
      {selectedPhoto && <div className="menu-photo-viewer" role="presentation" onClick={(event) => { if (event.currentTarget === event.target) setSelectedPhoto(null); }}>
        <div className="menu-photo-viewer__dialog" role="dialog" aria-modal="true" aria-label={`Photo of ${selectedPhoto.alt}`} onClick={(event) => { if (event.currentTarget === event.target) setSelectedPhoto(null); }}>
          <button ref={closePhotoButton} type="button" className="menu-photo-viewer__close" onClick={() => setSelectedPhoto(null)} aria-label="Close photo"><X size={24} /></button>
          <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
          <p>{selectedPhoto.alt}</p>
        </div>
      </div>}
    </div>
  );
}
