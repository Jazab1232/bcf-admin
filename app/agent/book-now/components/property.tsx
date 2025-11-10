import { GetListing } from "@/app/dashboard/listings/listing";
import { Listings } from "@/app/dashboard/listings/page";
import { useOrderContext } from "@/app/dashboard/orders/context/OrderContext";
import { DropDownArrow } from "@/components/Icons";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";

const Property: React.FC = () => {
  const {
    selectedListingId,
    setSelectedListingId,
    setSelectedCurrentListing,
  } = useOrderContext();

  const [listingData, setListingData] = useState<Listings[]>([]);
  const [openListing, setOpenListing] = useState(false);
  const [listingSearchValue, setListingSearchValue] = useState("");

  const fetchListings = useCallback(() => {
    const token = localStorage.getItem("token");

    GetListing(token ?? "")
      .then((data) => {
        const allListings = Array.isArray(data.data) ? data.data : [];
        const filteredListings = allListings.filter(
          (listing: Listings) => listing.status !== false
        );
        setListingData(filteredListings);
      })
      .catch((err) => console.log(err.message));
  }, []);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const filteredListings = listingData.filter((listing) =>
    `${listing.address} ${listing.city}`
      .toLowerCase()
      .includes(listingSearchValue.toLowerCase())
  );

  return (
    <div className="w-full flex flex-col justify-center items-center font-alexandria text-[#666666]">
      <div className="flex items-center gap-4">
        <Popover open={openListing} onOpenChange={setOpenListing}>
          <PopoverTrigger asChild>
            <button
              className={cn(
                "w-[432px] h-[42px] bg-[#EEEEEE] border-[1px] border-[#BBBBBB] px-3 flex items-center justify-between rounded-md",
                !selectedListingId && "text-muted-foreground"
              )}
            >
              {selectedListingId ? (
                <span className="font-normal text-base text-[#666666]">
                  {
                    listingData.find(
                      (listing) => listing.uuid === selectedListingId
                    )?.address
                  }
                  ,{" "}
                  {
                    listingData.find(
                      (listing) => listing.uuid === selectedListingId
                    )?.city
                  }
                </span>
              ) : (
                "Select Listing"
              )}
              <DropDownArrow />
            </button>
          </PopoverTrigger>

          <PopoverContent className="w-[432px] p-0">
            <Command shouldFilter={false}>
              <CommandInput
                placeholder="Search listing..."
                value={listingSearchValue}
                onValueChange={setListingSearchValue}
                className="h-9"
              />
              <CommandList>
                <CommandGroup>
                  {filteredListings.map((listing) => (
                    <CommandItem
                      key={listing.uuid}
                      onSelect={() => {
                        setSelectedListingId(listing.uuid);
                        setSelectedCurrentListing(listing);
                        setOpenListing(false);
                        setListingSearchValue("");
                      }}
                      className="cursor-pointer"
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selectedListingId === listing.uuid
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      />
                      {listing.address}, {listing.city}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default Property;
