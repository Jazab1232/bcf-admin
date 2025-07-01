import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CleanedProductOption } from "../../services/services";
import { SelectedService } from "./Services";
import { Services } from "../../services/page";

interface PricingCardProps {
  title: string;
  pricingOptions?: CleanedProductOption[];
  setSelectedServices?: React.Dispatch<React.SetStateAction<SelectedService[]>>;
  selectedServices?: SelectedService[];
  service: Services
}

export default function PricingCard({ title, pricingOptions, setSelectedServices, service, selectedServices }: PricingCardProps) {
  const [customPrice, setCustomPrice] = useState<string>("");
  const [customServiceName, setCustomServiceName] = useState('');
  const [selectedPrice, setSelectedPrice] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const isSelected = useMemo(() => {
    return (selectedServices ?? []).some((s) => s.uuid === service.uuid);
  }, [selectedServices, service.uuid]);

  useEffect(() => {
    if (pricingOptions && pricingOptions.length > 0 && selectedOption === null) {
      const firstOption = pricingOptions[0];
      setSelectedOption(firstOption?.title ?? '');
      setSelectedPrice(firstOption.amount ?? null);
    }
  }, [pricingOptions, selectedOption]);
  const handleSelectService = (optionValue?: string, customVal?: string) => {
    const currentOption = optionValue ?? selectedOption;
    const currentCustom = customVal ?? customPrice;

    if (!currentOption) return;

    let price: number | undefined = undefined;
    if (currentOption === "custom") {
      price = currentCustom ? Number(currentCustom) : undefined;
    } else {
      price = pricingOptions?.find(opt => opt.title === currentOption)?.amount ?? undefined;
    }

    if (setSelectedServices) {
      setSelectedServices(prev => {
        const alreadySelected = prev.some(item => item.uuid === service.uuid);
        if (alreadySelected) {
          // Only update price for the selected service
          return prev.map(item =>
            item.uuid === service.uuid ? { ...item, price } : item
          );
        }
        // If not already selected, do nothing
        return prev;
      });
    }
  };
  console.log("seeeee", selectedPrice)
  console.log('selectedService', selectedServices)
  return (
    <Card
      className={`!w-[250px] h-fit ${isSelected ? "border-[#6BAE41]" : "border-[#BBBBBB]"
        } bg-[#f5f5f5] border-2 rounded-[6px] px-2 py-4 text-[#333]`}
    >
      <CardContent className="p-0">
        <div className="flex items-start justify-between mb-2">
          <div className="flex justify-between gap-2 w-full items-center">
            <div
              onClick={() => {
                if (!selectedOption) return;

                let price: number | undefined = undefined;
                if (selectedOption === "custom") {
                  price = customPrice ? Number(customPrice) : undefined;
                } else {
                  price = pricingOptions?.find(opt => opt.title === selectedOption)?.amount ?? undefined;
                }

                if (setSelectedServices) {
                  setSelectedServices(prev => {
                    const alreadySelected = prev.some(item => item.uuid === service.uuid);
                    if (alreadySelected) {
                      return prev.filter(item => item.uuid !== service.uuid);
                    } else {
                      return [...prev, { title, uuid: service.uuid, price }];
                    }
                  });
                }
              }}

              className={`
                        ${!selectedOption ? "cursor-not-allowed opacity-50" : ""}
                        ${isSelected ? "bg-[#6BAE41] cursor-pointer" : "bg-[#4290E9] cursor-pointer"}
                        p-1 w-6 h-6 flex justify-center items-center rounded-md
                      `}
            >
              {isSelected ? (
                <Check className="text-white w-4 h-4" />
              ) : (
                <Plus className="text-white w-4 h-4" />
              )}
            </div>
            <div className="text-[16px] text-[#424242] text-center"><p>{title}</p></div>
            <div className={`text-[20px] font-[500] ${isSelected ? "text-[#6BAE41]" : "text-[#424242]"}`}>
              ${selectedPrice ? Number(selectedPrice).toFixed(2) : ''}
            </div>

          </div>
        </div>

        {Array.isArray(pricingOptions) && pricingOptions.length > 0 &&
          <Accordion type="single" collapsible defaultValue="pricing">
            <AccordionItem value="pricing" className="border-none">
              <AccordionTrigger className="text-[14px]font-[400] text-[#8E8E8E] flex justify-between">
                Pricing Options
              </AccordionTrigger>
              <AccordionContent className="text-[#666666] text-[11px] font-[400]">
                <RadioGroup
                  value={selectedOption || ''}
                  onValueChange={(value) => {
                    setSelectedOption(value);
                    if (value === "custom") {
                      setSelectedPrice(customPrice ? Number(customPrice) : null);
                    } else {
                      const matched = pricingOptions.find((opt) => opt.title === value);
                      if (matched) setSelectedPrice(matched.amount ?? null);
                    }
                    handleSelectService(value);
                  }}
                  className="flex flex-col ">
                  <div className="flex flex-col items-center justify-between gap-[10px]">
                    {pricingOptions?.map((option, idx) => (
                      <div key={idx} className="w-full flex items-center justify-between">
                        <RadioGroupItem
                          value={option?.title ?? ""}
                          id={`option-${idx}`}
                          className="w-[18px] h-[18px] border border-gray-400 rounded-[3px] relative
                                  appearance-none
                                  after:hidden
                                  data-[state=checked]:bg-transparent
                                  data-[state=checked]:before:content-['']
                                  data-[state=checked]:before:absolute
                                  data-[state=checked]:before:inset-0
                                  data-[state=checked]:before:m-auto
                                  data-[state=checked]:before:w-[14px]
                                  data-[state=checked]:before:h-[14px]
                                  data-[state=checked]:before:bg-[#4290E9]
                                  data-[state=checked]:before:rounded-[2px]"
                        />
                        <label htmlFor={`option-${idx}`} className="">
                          {option?.title ?? ''}
                        </label>
                        <span className="">${Number(option?.amount).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mt-2">
                      <label htmlFor="custom" className="text-[11px] text-[#666666]">Custom</label>
                    </div>
                    <div className="grid grid-cols-8 gap-2 mt-2 items-center">
                      <RadioGroupItem
                        value="custom"
                        id="custom"
                        className="w-[18px] h-[18px] border border-gray-400 rounded-[3px] relative
                          appearance-none
                          after:hidden
                          data-[state=checked]:bg-transparent
                          data-[state=checked]:before:content-['']
                          data-[state=checked]:before:absolute
                          data-[state=checked]:before:inset-0
                          data-[state=checked]:before:m-auto
                          data-[state=checked]:before:w-[14px]
                          data-[state=checked]:before:h-[14px]
                          data-[state=checked]:before:bg-[#4290E9]
                          data-[state=checked]:before:rounded-[2px]"
                      />
                      <Input
                        placeholder="Service Name"
                        className="h-[26px] px-[5px] bg-white text-[10px] col-span-5"
                        value={customServiceName}
                        onChange={(e) => {
                          setCustomServiceName(e.target.value);
                          // Do NOT auto-select custom radio here
                        }}
                      />
                      <Input
                        type="number"
                        min={0}
                        placeholder="$__"
                        className="h-[26px] px-[3px] bg-white text-[10px] col-span-2"
                        value={customPrice}
                        onChange={e => {
                          setCustomPrice(e.target.value);
                          if (selectedOption === "custom") {
                            setSelectedPrice(e.target.value ? Number(e.target.value) : null);
                            handleSelectService("custom", e.target.value);
                          }

                        }}
                      />
                    </div>
                  </div>
                </RadioGroup>

              </AccordionContent>
            </AccordionItem>
          </Accordion>

        }
      </CardContent>
    </Card>
  );
}
