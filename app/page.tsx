import { Contianer } from "@/components/contianer";
import { SearchBar } from "@/components/searchbar";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full justify-center">
      <Contianer className="flex min-h-screen w-full items-center justify-center">
        <SearchBar />
      </Contianer>
    </div>
  );
}
