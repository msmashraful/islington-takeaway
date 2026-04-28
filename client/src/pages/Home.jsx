import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/productApi";
import { fetchCategories } from "../api/categoryApi";
import { useCart } from "../hooks/useCart";

import heroFood from "../assets/images/home/hero-food.webp";
import customer1 from "../assets/images/home/customer-1.webp";
import customer2 from "../assets/images/home/customer-2.webp";
import customer3 from "../assets/images/home/customer-3.webp";
import customer4 from "../assets/images/home/customer-4.webp";
import restaurant from "../assets/images/home/restaurant.webp";
import chef1 from "../assets/images/home/chef-1.webp";
import chef2 from "../assets/images/home/chef-2.webp";
import chef3 from "../assets/images/home/chef-3.webp";
import chef4 from "../assets/images/home/chef-4.webp";
import testimonialUser from "../assets/images/home/testimonial-user.webp";
import reservationBg from "../assets/images/home/reservation-bg.webp";
import footer1 from "../assets/images/home/footer-1.webp";
import footer2 from "../assets/images/home/footer-2.webp";
import footer3 from "../assets/images/home/footer-3.webp";
import footer4 from "../assets/images/home/footer-4.webp";


export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [spicyLevels, setSpicyLevels] = useState({});
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedSpecialCategory, setSelectedSpecialCategory] = useState("");
  const [hoveredArrow, setHoveredArrow] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productData, categoryData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);

        setProducts(productData);
        setCategories(categoryData);

        if (categoryData.length > 0) {
          setSelectedSpecialCategory(categoryData[0].name);
        }

        const initialSpicy = {};
        productData.forEach((item) => {
          initialSpicy[item.id] = "medium";
        });
        setSpicyLevels(initialSpicy);
      } catch (error) {
        console.error("Failed to load homepage data:", error);
      }
    };

    loadData();
  }, []);

  const featuredProducts = useMemo(() => products.slice(0, 4), [products]);
  const menuPreview = useMemo(() => products.slice(0, 8), [products]);

  const specialMenuItems = useMemo(() => {
    if (!selectedSpecialCategory) return [];
    return products
      .filter((item) => item.category === selectedSpecialCategory)
      .slice(0, 3);
  }, [products, selectedSpecialCategory]);

  const specialMainItem = specialMenuItems[0] || null;

  const handleSpicyChange = (productId, value) => {
    setSpicyLevels((prev) => ({
      ...prev,
      [productId]: value,
    }));
  };

  const handleAddToCart = (product) => {
    const selectedSpicy = spicyLevels[product.id] || "medium";
    addToCart(product, selectedSpicy);
    alert(`Added to cart (${selectedSpicy})`);
  };

  const heroCustomers = [customer1, customer2, customer3, customer4];

  const serviceCards = [
    { title: "Fast Delivery", text: "Promise to deliver within 30 mins", icon: "🚚" },
    { title: "Pick Up", text: "Promise to deliver within 30 mins", icon: "🧾" },
    { title: "Dine In", text: "Promise to deliver within 30 mins", icon: "🍽️" },
  ];

  const chefList = [
    {
      name: "Rocky Bhai",
      role: "Assistant Chef",
      image: chef1,
      bg: "#c9d9d4",
    },
    {
      name: "Jeckson",
      role: "Assistant Chef",
      image: chef2,
      bg: "#d9d9de",
    },
    {
      name: "Young Ra",
      role: "Assistant Chef",
      image: chef3,
      bg: "#dfe8e3",
    },
    {
      name: "Smith Da Don",
      role: "Head Chef",
      image: chef4,
      bg: "#f2dc8f",
    },
  ];

  const footerCollage = [footer1, footer2, footer3, footer4];

  const socialIcons = ["◙", "f", "🐦", "in"];
  const categoryIcons = ["🍔", "🍕", "🧁", "🍜", "🍦"];



  return (
    <div className="w-full overflow-x-hidden bg-[#f5f5f3] text-slate-800">
      {/* HERO */}
      <section className="relative -mt-[6px] overflow-visible bg-[#efefec] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          className="absolute right-0 top-[-140px] hidden h-[calc(100%+140px)] w-[54%] bg-[#8fc174] lg:block"
          style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div className="relative z-10 mx-auto grid min-h-[760px] max-w-[1400px] grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[1.1fr_1fr_0.9fr] lg:gap-5 lg:pb-12">
          {/* left */}
          <div className="px-1 lg:pl-7 lg:pr-5">
            <h1 className="mb-4 text-5xl font-extrabold leading-none tracking-[-0.04em] text-[#213547] sm:text-6xl xl:text-[76px]">
              Choose
              <br />
              <span className="text-[#ef6a63]">Tasty</span> food
            </h1>

            <p className="mb-7 max-w-[420px] text-base leading-7 text-[#607080] sm:text-lg">
              This is a type of restaurant which to typically serves food
            </p>

            <div className="mb-10 flex flex-wrap items-center gap-4 sm:gap-[18px]">
              <button className="rounded-[10px] bg-[#f4cd19] px-7 py-3.5 font-bold text-[#202020] shadow-[0_10px_20px_rgba(244,205,25,0.25)]">
                Explore Food
              </button>

              <div className="flex items-center gap-3 font-bold text-[#5b6670]">
                <div className="relative grid h-[46px] w-[46px] place-items-center rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                  <span className="ml-[2px] text-base">▶</span>
                  <div
                    className="absolute inset-[-4px] rounded-full"
                    style={{
                      borderLeft: "4px solid #f7a600",
                      borderTop: "4px solid transparent",
                      borderRight: "4px solid transparent",
                      borderBottom: "4px solid transparent",
                      transform: "rotate(-15deg)",
                    }}
                  />
                </div>
                <span className="underline">How to order</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center">
                {heroCustomers.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt="customer"
                    loading="lazy"
                    className={`h-[54px] w-[54px] rounded-full border-[3px] border-white object-cover shadow-[0_6px_14px_rgba(0,0,0,0.1)] ${
                      index === 0 ? "ml-0" : "-ml-[14px]"
                    }`}
                  />
                ))}
              </div>

              <div>
                <div className="mb-1 text-lg font-bold text-[#202833]">
                  Our Happy Customer
                </div>
                <div className="text-lg text-slate-500">
                  <span className="mr-1.5 text-[#f4a300]">★</span>
                  <strong className="text-[#202833]">4.9</strong> (10k+ Reviews)
                </div>
              </div>
            </div>
          </div>

          {/* center */}
          <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[520px]">
            <div className="absolute h-[320px] w-[320px] rounded-full border-[3px] border-white/55 bg-[#ebe6d4] opacity-80 sm:h-[520px] sm:w-[520px]" />
            <div className="absolute h-[270px] w-[270px] rounded-full border-[3px] border-white/55 bg-[#e3dfc2] opacity-80 sm:h-[440px] sm:w-[440px]" />
            <div className="absolute h-[220px] w-[220px] rounded-full bg-[#ead811] sm:h-[380px] sm:w-[380px]" />
            <div className="absolute h-[210px] w-[210px] overflow-hidden rounded-full border-[6px] border-white/70 bg-white shadow-[0_20px_40px_rgba(0,0,0,0.18)] sm:h-[360px] sm:w-[360px]">
              <img
                src={heroFood}
                alt="hero food"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* right */}
          <div className="mx-auto flex w-full max-w-[320px] flex-col gap-6 lg:mx-0 lg:justify-self-end">
            {serviceCards.map((card, index) => (
              <div
                key={index}
                className="flex items-center gap-[18px] rounded-[14px] border-2 border-white/55 bg-white/10 px-[18px] py-5 backdrop-blur-[2px]"
              >
                <div className="grid h-[74px] w-[74px] place-items-center rounded-full bg-[#f7f7f7] text-[30px]">
                  {card.icon}
                </div>
                <div>
                  <div className="mb-2 text-2xl font-extrabold text-white">
                    {card.title}
                  </div>
                  <div className="text-base leading-6 text-white/85">
                    {card.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESTAURANT */}
      <section className="bg-[#f5f6f2] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-[60px]">
          <div className="relative flex min-h-[420px] items-center justify-center">
            <div
              className="absolute left-[20px] top-[10px] h-[280px] w-[280px] bg-[#cfe6df] sm:left-[40px] sm:h-[420px] sm:w-[420px]"
              style={{ clipPath: "polygon(0 0, 50% 0, 100% 100%, 0% 100%)" }}
            />
            <div className="relative z-10 h-[260px] w-[260px] overflow-hidden rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.15)] sm:h-[320px] sm:w-[320px]">
              <img
                src={restaurant}
                alt="restaurant"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute z-20 h-[170px] w-[170px] rounded-full border-2 border-white/80 sm:h-[220px] sm:w-[220px]" />
          </div>

          <div>
            <h2 className="mb-4 text-3xl font-extrabold text-slate-800 sm:text-[34px]">
              A Premium <br />
              <span className="text-[#ef6a63]">Restaurant</span> In Our City
            </h2>

            <p className="mb-4 text-base leading-7 text-slate-500">
              Experience a refined dining atmosphere where exceptional taste meets elegant presentation, crafted to deliver a truly memorable experience.
            </p>
            <p className="mb-7 text-base leading-7 text-slate-500">
              Every dish is prepared with carefully selected ingredients to ensure quality, comfort, and a flavor that keeps you coming back.
            </p>

            <button className="rounded-[10px] bg-[#f4cd19] px-7 py-3.5 font-bold text-[#111] shadow-[0_10px_20px_rgba(244,205,25,0.3)]">
              See Our Restaurant
            </button>
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section className="bg-[#f5f5f3] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="mb-12 text-center text-4xl font-extrabold tracking-[-0.03em] text-[#111] sm:text-5xl lg:text-[54px]">
            Our <span className="text-[#ef6a63]">Populer</span> Dishes
          </h2>

          {featuredProducts.length === 0 ? (
            <div className="p-8 text-center">No featured dishes found.</div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {featuredProducts.map((item, index) => (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="bg-white pb-[18px] shadow-[0_10px_25px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
                  >
                    <Link to={`/products/${item.id}`} className="block">
                      <img
                        src={
                          item.image
                            ? `${import.meta.env.VITE_API_BASE_URL}${item.image}`
                            : "https://via.placeholder.com/280"
                        }
                        alt={item.name}
                        className="mb-[22px] block h-[220px] w-full rounded-b-[28px] object-cover"
                      />
                    </Link>

                    <div className={index === 1 ? "px-[18px]" : "px-[10px]"}>
                      <h3 className="mb-[10px] text-xl font-extrabold uppercase text-slate-800">
                        {item.name}
                      </h3>

                      <p className="mb-[18px] min-h-[54px] text-base leading-6 text-[#8b8b8b]">
                        {item.description?.slice(0, 55) || "Delicious food from our kitchen..."}
                      </p>

                      <select
                        value={spicyLevels[item.id]}
                        onChange={(e) => handleSpicyChange(item.id, e.target.value)}
                        className="mb-4 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none"
                      >
                        <option value="mild">Mild</option>
                        <option value="medium">Medium</option>
                        <option value="hot">Hot</option>
                      </select>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="text-2xl font-extrabold text-[#35b67a]">
                          £{item.price}
                        </div>

                        <button
                          onClick={() => handleAddToCart(item)}
                          className={`rounded-[10px] border px-6 py-3 transition-all duration-300 ${
                            hoveredId === item.id
                              ? "scale-105 border-[#35b67a] bg-[#35b67a] text-white"
                              : "border-[#e4ddd6] bg-[#f7f3ef] text-slate-800"
                          }`}
                        >
                          Add to cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-11 flex justify-center gap-3.5">
              <button
                onMouseEnter={() => setHoveredArrow("left")}
                onMouseLeave={() => setHoveredArrow(null)}
                className={`h-12 w-12 rounded-full transition-all duration-300 ${
                  hoveredArrow === "left" ? "bg-[#f4cd19]" : "bg-[#d8dbe0]"
                }`}
              >
                ‹
              </button>
              <button
                onMouseEnter={() => setHoveredArrow("right")}
                onMouseLeave={() => setHoveredArrow(null)}
                className={`h-12 w-12 rounded-full transition-all duration-300 ${
                  hoveredArrow === "right" ? "bg-[#f4cd19]" : "bg-[#d8dbe0]"
                }`}
              >
                ›
              </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* SPECIAL MENU */}
      <section className="bg-[#f5f5f3] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="mb-14 text-center text-4xl font-extrabold tracking-[-0.03em] text-[#213547] sm:text-5xl lg:text-[52px]">
            Our <span className="text-[#ef6a63]">Special</span> Menu
          </h2>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr_260px] lg:items-center lg:gap-[30px]">
            <div>
              {categories.length === 0 ? (
                <p className="text-slate-500">No categories found.</p>
              ) : (
                <div className="flex flex-col gap-5">
                  {categories.slice(0, 5).map((category, index) => {
                    const isActive = selectedSpecialCategory === category.name;
                    const icon = categoryIcons[index] || "🍽️";

                    return (
                      <div
                        key={category.id}
                        onClick={() => setSelectedSpecialCategory(category.name)}
                        className="flex cursor-pointer items-center justify-between gap-3"
                      >
                        <div
                          className={`inline-flex items-center gap-2.5 rounded-lg ${
                            isActive
                              ? "bg-[#f4cd19] px-[14px] py-2 text-[#202020] font-bold"
                              : "text-[#5f6b7a]"
                          }`}
                        >
                          <span>{icon}</span>
                          <span>{category.name}</span>
                        </div>

                        {isActive && (
                          <div className="h-7 w-[2px] rounded-full bg-[#f4cd19]" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative flex min-h-[320px] items-center justify-center sm:min-h-[420px]">
              <div
                className="absolute h-[280px] w-[280px] bg-[#cfe6df] sm:h-[360px] sm:w-[360px]"
                style={{ clipPath: "polygon(50% 0, 100% 0, 100% 100%, 0 100%)" }}
              />
              <div className="relative z-10 h-[230px] w-[230px] overflow-hidden rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.14)] sm:h-[290px] sm:w-[290px]">
                <img
                  src={
                    specialMainItem?.image
                      ? `${import.meta.env.VITE_API_BASE_URL}${specialMainItem.image}`
                      : heroFood
                  }
                  alt={specialMainItem?.name || "Special Menu"}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute z-20 h-[170px] w-[170px] rounded-full border-2 border-white/80 sm:h-[220px] sm:w-[220px]" />
            </div>

            <div className="flex flex-col items-start gap-7">
              {specialMenuItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="flex items-center gap-[18px] no-underline"
                >
                  <div className="grid h-[82px] w-[82px] place-items-center rounded-full bg-[#f7f7f7] shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
                    <div className="h-16 w-16 overflow-hidden rounded-full">
                      <img
                        src={
                          item.image
                            ? `${import.meta.env.VITE_API_BASE_URL}${item.image}`
                            : "https://via.placeholder.com/80"
                        }
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="text-2xl font-semibold text-[#213547]">
                    {item.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-9 flex justify-center gap-3.5">
              <button
                onMouseEnter={() => setHoveredArrow("left")}
                onMouseLeave={() => setHoveredArrow(null)}
                className={`h-12 w-12 rounded-full transition-all duration-300 ${
                  hoveredArrow === "left" ? "bg-[#f4cd19]" : "bg-[#d8dbe0]"
                }`}
              >
                ‹
              </button>
              <button
                onMouseEnter={() => setHoveredArrow("right")}
                onMouseLeave={() => setHoveredArrow(null)}
                className={`h-12 w-12 rounded-full transition-all duration-300 ${
                  hoveredArrow === "right" ? "bg-[#f4cd19]" : "bg-[#d8dbe0]"
                }`}
              >
                ›
              </button>
          </div>
        </div>
      </section>

      {/* CHEF */}
      <section className="bg-[#f5f5f3] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="mb-14 text-center text-4xl font-extrabold tracking-[-0.03em] text-[#213547] sm:text-5xl lg:text-[52px]">
            Meet Our <span className="text-[#ef6a63]">Chef</span>
          </h2>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4">
            {chefList.map((chef) => (
              <div
                key={chef.name}
                className="cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_32px_rgba(0,0,0,0.08)]"
              >
                <div
                  className="mb-[18px] h-[280px] w-full overflow-hidden"
                  style={{ background: chef.bg }}
                >
                  <img
                    src={chef.image}
                    alt={chef.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="mb-1.5 text-[28px] font-extrabold tracking-[-0.02em] text-slate-900">
                  {chef.name}
                </h3>
                <p className="text-[15px] tracking-[0.12em] text-slate-500">
                  {chef.role}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-11 flex justify-center">
            <button className="rounded-lg bg-[#f4cd19] px-[30px] py-3.5 font-extrabold text-[#111] shadow-[0_10px_20px_rgba(244,205,25,0.25)]">
              SEE MORE CHEF
            </button>
          </div>
        </div>
      </section>

      {/* REGULAR MENU */}
      <section className="bg-[#f6f4ea] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="mb-14 text-center text-4xl font-extrabold tracking-[-0.03em] text-slate-800 sm:text-5xl lg:text-[52px]">
            Our Regular <span className="text-[#35b67a]">Menu</span>
          </h2>

          {menuPreview.length === 0 ? (
            <div className="text-center text-lg text-slate-500">
              No regular menu items found.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-[54px]">
                {[menuPreview.slice(0, 5), menuPreview.slice(0, 5)].map((column, colIndex) => (
                  <div key={colIndex}>
                    {column.map((item, index) => (
                      <div
                        key={`${colIndex}-${item.id}-${index}`}
                        className={`mb-6 pb-[22px] ${
                          index !== column.length - 1 ? "border-b border-dashed border-[#aeb6b7]" : ""
                        }`}
                      >
                        <div className="mb-[10px] flex items-start justify-between gap-5">
                          <h3 className="text-2xl font-extrabold leading-tight text-[#213547]">
                            {item.name}
                          </h3>
                          <div className="whitespace-nowrap text-[28px] font-extrabold text-[#35b67a]">
                            £{item.price}
                          </div>
                        </div>

                        <p className="text-base leading-7 text-slate-500">
                          {item.description || "Ground chicken breast, mustard, paprika"}
                        </p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-9 flex justify-center">
                <Link to="/products">
                  <button className="rounded-lg bg-[#f4cd19] px-[30px] py-3.5 font-extrabold text-[#111] shadow-[0_10px_20px_rgba(244,205,25,0.25)]">
                    View All Menu
                  </button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* RESERVATION */}
      <section
        className="relative bg-cover bg-center bg-no-repeat px-4 py-20 sm:px-6 lg:px-8 xl:px-10"
        style={{
          backgroundImage: `linear-gradient(rgba(118, 126, 71, 0.55), rgba(118, 126, 71, 0.55)), url(${reservationBg})`,
        }}
      >
        <div className="mx-auto max-w-[1320px]">
          <h2 className="mb-10 text-center text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]">
            Reservation
          </h2>

          <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {["Name :", "Phone :", "Date :", "Time :", "Seats :", "Email :"].map((label) => (
              <div
                key={label}
                className="flex min-h-[76px] items-center rounded-lg border border-white/55 bg-[#17314a] px-[22px] text-lg font-semibold text-white shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
              >
                {label}
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <button className="rounded-lg bg-[#f4cd19] px-[30px] py-3.5 font-extrabold text-[#111] shadow-[0_10px_20px_rgba(244,205,25,0.25)]">
              Book a Table
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-[#f5f5f3] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-[60px]">
          <div className="relative flex items-center justify-center">
            <div className="absolute left-[70px] top-5 z-0 h-[300px] w-[300px] bg-[#35b67a] sm:left-[115px] sm:h-[405px] sm:w-[430px]" />
            <div className="absolute left-[50px] top-0 z-10 h-[300px] w-[300px] bg-[#f4cd19] sm:left-[100px] sm:h-[410px] sm:w-[430px]" />
            <div className="relative z-20 h-[280px] w-[280px] overflow-hidden bg-white shadow-[0_18px_35px_rgba(0,0,0,0.08)] sm:h-[390px] sm:w-[430px]">
              <img
                src={testimonialUser}
                alt="Customer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="relative">
            <h2 className="mb-6 text-4xl font-extrabold leading-tight tracking-[-0.03em] text-[#213547] sm:text-5xl lg:text-[52px]">
              What Our <span className="text-[#ef6a63]">Customers</span> Say
              <br />
              About Us
            </h2>

            <div className="mb-[18px] text-[26px] tracking-[4px] text-[#f4a300]">
              ★★★★★
            </div>

            <h3 className="mb-2 text-3xl font-extrabold text-[#213547] sm:text-[34px]">
              Smith
            </h3>
            <p className="mb-6 text-lg text-slate-400">Local Customer</p>

            <p className="mb-8 max-w-[640px] text-lg font-semibold leading-8 text-slate-600 sm:text-xl">
              Outstanding service and exceptional quality. The food was fresh, well-prepared, and delivered on time. Highly recommended for anyone looking for a premium dining experience.
            </p>

            <div className="flex gap-3.5">
              <button
                onMouseEnter={() => setHoveredArrow("left")}
                onMouseLeave={() => setHoveredArrow(null)}
                className={`h-12 w-12 rounded-full transition-all duration-300 ${
                  hoveredArrow === "left" ? "bg-[#f4cd19]" : "bg-[#d8dbe0]"
                }`}
              >
                ‹
              </button>
              <button
                onMouseEnter={() => setHoveredArrow("right")}
                onMouseLeave={() => setHoveredArrow(null)}
                className={`h-12 w-12 rounded-full transition-all duration-300 ${
                  hoveredArrow === "right" ? "bg-[#f4cd19]" : "bg-[#d8dbe0]"
                }`}
              >
                ›
              </button>
            </div>

            <div className="pointer-events-none absolute bottom-0 right-2 text-[120px] font-extrabold leading-none text-black/5 sm:text-[180px]">
              ”
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="overflow-hidden bg-[#8fc174] px-4 py-20 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-[1.6fr_0.6fr_0.6fr_0.6fr_1.7fr] lg:gap-4">
          <div>
            <h2 className="mb-[22px] text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[42px]">
              Subscribe Our
              <br />
              <span className="text-[#ef6a63]">Newsletter</span>
            </h2>

            <input
              type="email"
              placeholder="Enter your email"
              className="mb-[26px] h-[52px] w-full max-w-[240px] rounded-lg border-none bg-[#f7f7f7] px-4 text-[15px] text-slate-800 outline-none"
            />

            <div className="flex items-center gap-[14px]">
              {socialIcons.map((icon, index) => (
                <div
                  key={index}
                  className="grid h-[26px] w-[26px] place-items-center rounded border border-white/45 text-[13px] font-bold text-white"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] text-lg font-bold text-white">Services</h4>
            <div className="flex flex-col gap-3">
              {["Email marketing", "Campaign", "Branding", "Offline"].map((item) => (
                <span key={item} className="text-[15px] text-white/90">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] text-lg font-bold text-white">About</h4>
            <div className="flex flex-col gap-3">
              {["Our story", "Benefits", "Team", "Careers"].map((item) => (
                <span key={item} className="text-[15px] text-white/90">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] text-lg font-bold text-white">Help</h4>
            <div className="flex flex-col gap-3">
              {["FAQ", "Contact us"].map((item) => (
                <span key={item} className="text-[15px] text-white/90">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-h-[220px]">
            <div className="grid grid-cols-2 gap-2.5 sm:w-fit">
              {footerCollage.map((src, index) => (
                <div
                  key={index}
                  className="h-[92px] w-[92px] overflow-hidden rounded-2xl bg-white"
                >
                  <img
                    src={src}
                    alt="Food"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="absolute left-[97px] top-[97px] z-10 grid h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-[0_8px_18px_rgba(0,0,0,0.12)]">
              <div className="relative h-5 w-5 rounded-[6px] border-[2.5px] border-[#8fc174]">
                <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#8fc174]" />
                <div className="absolute right-[2px] top-[2px] h-[3px] w-[3px] rounded-full bg-[#8fc174]" />
              </div>
            </div>

            <img
              src={chef4}
              alt="Chef"
              loading="lazy"
              className="absolute -bottom-1.5 right-0 h-[220px] w-[140px] rounded-[18px] object-cover object-top sm:right-[-20px] sm:w-[160px] lg:right-[-34px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}