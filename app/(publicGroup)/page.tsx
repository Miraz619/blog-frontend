import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Home = () => {
  return (
    <div className="p-10">
      <p>I am home</p>

      <Button className="mt-2">Click me</Button>

      <div className="mx-auto mt-10 w-full max-w-md px-12">
        <Carousel>
          <CarouselContent>
            <CarouselItem>
              <div className="flex h-40 items-center justify-center rounded-lg border">
                1
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="flex h-40 items-center justify-center rounded-lg border">
                2
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="flex h-40 items-center justify-center rounded-lg border">
                3
              </div>
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
};

export default Home;