import { Card, CardBody, CardFooter } from '@heroui/card';
import { Image } from '@heroui/image';
import { Chip } from '@heroui/chip';

interface RestaurantDetailsCardProps {
  name: string;
  image: string;
  rating: number;
  reviews: number;
  price: string;
}

export function RestaurantDetailsCard(props: RestaurantDetailsCardProps) {
  const { name, image, price, rating, reviews } = props;

  return (
    <Card isPressable shadow="sm" onPress={() => console.log('item pressed')}>
      <CardBody className="overflow-visible p-0">
        <Image
          alt={name}
          className="object-cover w-full h-48 min-w-xs"
          radius="md"
          shadow="sm"
          src={image}
          width="100%"
        />
      </CardBody>
      <CardFooter className="flex flex-col justify-between text-small">
        <div className="flex flex-row justify-between items-center w-full">
          <b>{name}</b>
          <p className="text-default-500">{price}</p>
        </div>
        <div className="flex flex-row justify-between items-center w-full">
          <Chip color="success" className="text-white">
            {rating}
          </Chip>
          <Chip color="default" className="text-white">
            {reviews} reviews
          </Chip>
        </div>
      </CardFooter>
    </Card>
  );
}
