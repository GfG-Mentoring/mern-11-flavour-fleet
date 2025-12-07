import { useEffect, useState } from 'react';
import { Image } from '@heroui/image';
import { useQuery } from '@tanstack/react-query';

import { getRestaurants } from '@/api/restaurant';
import { RestaurantDetailsCard } from '@/components/restaurant-details-card';
import DashboardLayout from '@/layouts/default';

const useGeoLocation = ({ highAccuracy }: { highAccuracy?: boolean }) => {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const getLocation = async () => {
    try {
      const location = (await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: highAccuracy || false,
        });
      })) as any;

      setLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      console.error(error);
      setLocation(null);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return { location };
};

export default function IndexPage() {
  const firstOrderInspiration = [
    {
      category: 'Biryani',
      image:
        'https://b.zmtcdn.com/data/o2_assets/bf2d0e73add1c206aeeb9fec762438111727708719.png',
    },
    {
      category: 'Pizza',
      image:
        'https://b.zmtcdn.com/data/o2_assets/d0bd7c9405ac87f6aa65e31fe55800941632716575.png',
    },
    {
      category: 'Chicken',
      image:
        'https://b.zmtcdn.com/data/dish_images/197987b7ebcd1ee08f8c25ea4e77e20f1634731334.png',
    },
    {
      category: 'Healthy',
      image:
        'https://b.zmtcdn.com/data/o2_assets/94d3d2045e5f75fe2e6f49ba9f72fe641686120346.png',
    },
  ];

  const topBrands = [
    {
      name: 'Empire Restaurant',
      image:
        'https://b.zmtcdn.com/data/brand_creatives/logos/47f8ccc7ee4fa0230f9a2bbac7420648_1728976968.png',
    },
    {
      name: 'Meghana Foods',
      image:
        'https://b.zmtcdn.com/data/brand_creatives/logos/ec72c289aa01d947fe15a009ce8e559f_1616052816.png',
    },
    {
      name: 'Nandini Deluxe',
      image:
        'https://b.zmtcdn.com/data/brand_creatives/logos/2cc6c2167bd78c4f739c32197cf33276_1700582967.png',
    },
    {
      name: "Domino's Pizza",
      image:
        'https://b.zmtcdn.com/data/brand_creatives/logos/1a985408ca7ad8fd097f2c47db9c5cb6_1611252598.png',
    },
  ];

  const { location } = useGeoLocation({ highAccuracy: true });

  console.log(location);

  const { data: restaurants = [], isLoading: isLoadingRestaurants } = useQuery({
    queryKey: ['restaurants', location?.latitude, location?.longitude],
    queryFn: () =>
      getRestaurants(location?.latitude || 0, location?.longitude || 0),
    enabled: !!location?.latitude && !!location?.longitude,
  });

  if (isLoadingRestaurants) {
    return (
      <div>
        <span>Loading...</span>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <section className="">
        <h1 className="p-4 pt-0 text-4xl font-semibold">Welcome,</h1>
        <div className="p-8 w-full bg-amber-50">
          <h2 className="p-4 text-2xl font-semibold">
            First Order Inspiration
          </h2>
          <div className="flex flex-wrap gap-24 justify-center mx-auto w-full max-w-5xl">
            {firstOrderInspiration.map((item) => (
              <div key={item.category} className="space-y-2 text-center">
                <Image
                  alt={item.category}
                  className="rounded-full"
                  height={150}
                  src={item.image}
                  width={150}
                />
                <span className="text-sm font-medium text-center">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-8 w-full">
          <h2 className="p-4 text-2xl font-semibold">Top Brands</h2>
          <div className="flex flex-wrap gap-24 justify-center mx-auto w-full max-w-5xl">
            {topBrands.map((item) => (
              <div key={item.name} className="space-y-2 text-center">
                <Image
                  alt={item.name}
                  className="rounded-full"
                  height={150}
                  src={item.image}
                  width={150}
                />
                <span className="text-sm font-medium text-center">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="p-4 mt-4 text-2xl font-semibold">
              Food delivery restaurants near you.
            </h2>
            <div className="flex flex-wrap gap-6 w-full">
              {restaurants.map((restaurant: any) => (
                <RestaurantDetailsCard
                  key={restaurant._id}
                  image="https://b.zmtcdn.com/data/pictures/chains/1/19263281/929594f38f937da64f6b99c2961df3dd_o2_featured_v2.jpg"
                  name={restaurant.restaurantName}
                  price={`₹${restaurant.averagePrice}`}
                  rating={restaurant.averageRating}
                  reviews={restaurant.reviews.length}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}
