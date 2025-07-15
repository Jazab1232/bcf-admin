import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import React, { useState, useEffect } from 'react';
import { GetVendors } from '../orders';
import { VendorData } from '../[id]/page';
import dayjs from "dayjs";
import { SelectedService } from './Services';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { useOrderContext } from '../context/OrderContext';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

interface WorkHours {
  start_time: string;
  end_time: string;
  break_start: string;
  break_end: string;
}

interface Slots {
  start: string;
  end: string;
  title: string;
  className: string;
}
interface CalendarProps {
  selectedVendors: string[];
  vendorColors: Record<string, string>;
  service: SelectedService;
  recommendTime: number;
  showAllVendors: number;
  scheduleOverride: number;
  calendarIdx: number;
  showAllVendorsMap: Record<number, 0 | 1>;
  scheduleOverrideMap: Record<number, 0 | 1>;
  recommendTimeMap: Record<number, 0 | 1>;
}



function generateMarkedSlots(date: string, workHours: WorkHours, interval = 15): Slots[] {
  if (!workHours) return [];

  const slots = [];
  const start = dayjs(`${date}T${workHours.start_time}`);
  const end = dayjs(`${date}T${workHours.end_time}`);
  const breakStart = dayjs(`${date}T${workHours.break_start}`);
  const breakEnd = dayjs(`${date}T${workHours.break_end}`);

  let current = start;

  while (current.isBefore(end)) {
    const next = current.add(interval, 'minute');

    const inBreak = next.isAfter(breakStart) && current.isBefore(breakEnd);

    if (!inBreak) {
      slots.push({
        id: current.toISOString(), // 👈 add this
        start: current.toISOString(),
        end: next.toISOString(),
        title: 'Available',
        className: 'slot-available',
      });
    }

    current = next;
  }

  return slots;
}

function generateAllDaySlots(date: string, interval = 15): Slots[] {
  const slots: Slots[] = [];
  const start = dayjs(`${date}T00:00:00`);
  const end = dayjs(`${date}T24:00:00`);
  let current = start;

  while (current.isBefore(end)) {
    const next = current.add(interval, 'minute');
    slots.push({
      start: current.toISOString(),
      end: next.toISOString(),
      title: '',
      className: 'slot-unavailable',
    });
    current = next;
  }

  return slots;
}




export default function OneDayCalendar({ selectedVendors, vendorColors, service, showAllVendorsMap, scheduleOverrideMap, recommendTimeMap, calendarIdx }: CalendarProps) {
  const {
    selectedSlots,
    setSelectedSlots
  } = useOrderContext();
  const [events, setEvents] = useState<Slots[]>([]);
  const [vendors, setVendors] = React.useState<VendorData[]>([]);
  const [currentDate, setCurrentDate] = useState<string>(dayjs().format('YYYY-MM-DD'));
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [clickedSlot, setClickedSlot] = useState<{ start: string; end: string } | null>(null);
  const [availableSlotVendors, setAvailableSlotVendors] = useState<VendorData[]>([]);

  console.log('selectedSlots', selectedSlots);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }

    GetVendors(token)
      .then((data) => {
        setVendors(data.data);
      })
      .catch((err) => console.log(err.message));
  }, []);

  useEffect(() => {
    const date = currentDate;

    const filteredVendors = vendors.filter((vendor) =>
      vendor.uuid !== undefined && selectedVendors.includes(vendor.uuid)
    );

    if (!filteredVendors.length) return;

    const fullDaySlots = generateAllDaySlots(date, 15); // Unavailable baseline
    const availableSlotMap = new Map<string, Slots>();

    filteredVendors.forEach((vendor) => {
      if (!vendor.work_hours) return;

      const vendorSlots = generateMarkedSlots(date, vendor.work_hours, 15);
      vendorSlots.forEach((slot) => {
        const key = `${slot.start}_${slot.end}`;
        availableSlotMap.set(key, {
          ...slot,
          className: 'slot-available'
        });
      });
    });

    const finalSlots = fullDaySlots.map((slot) => {
      const key = `${slot.start}_${slot.end}`;
      const matchedAvailable = availableSlotMap.get(key);

      if (matchedAvailable) {
        // Check if already selected
        const matchingSelected = selectedSlots.find(
          (s) =>
            s.service_id === service.uuid &&
            dayjs(`${s.date}T${s.start_time}`).toISOString() === slot.start &&
            dayjs(`${s.date}T${s.end_time}`).toISOString() === slot.end
        );


        if (matchingSelected) {
          return {
            ...matchedAvailable,
            title: vendors.find(v => v.uuid === matchingSelected.vendor_id)?.first_name + ' ' +
              vendors.find(v => v.uuid === matchingSelected.vendor_id)?.last_name + '\n' +
              service.title,
            className: `slot-selected vendor-${matchingSelected.vendor_id}`
          };
        }

        return matchedAvailable;
      }

      return { ...slot, title: 'Unavailable', className: 'slot-unavailable' };
    });

    setEvents(finalSlots);
  }, [vendors, currentDate, selectedVendors, selectedSlots, service.title, service.uuid]);

  const prevVendorsRef = React.useRef<string[]>([]);
  const prevDateRef = React.useRef<string>(currentDate);

  useEffect(() => {
    const vendorsChanged =
      JSON.stringify(prevVendorsRef.current) !== JSON.stringify(selectedVendors);
    const dateChanged = prevDateRef.current !== currentDate;

    if (vendorsChanged || dateChanged) {
      setSelectedSlots((prev) =>
        prev.filter((slot) => slot.service_id !== service.uuid)
      );

      prevVendorsRef.current = selectedVendors;
      prevDateRef.current = currentDate;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVendors, currentDate]);




  const onEventClick = async (info: import('@fullcalendar/core').EventClickArg) => {
    if (!info.event.start || !info.event.end) return;

    const clicked = {
      start: info.event.start.toISOString(),
      end: info.event.end.toISOString(),
    };

    const slotStart = dayjs(info.event.start).format('HH:mm');
    const slotEnd = dayjs(info.event.end).format('HH:mm');
    const selectedDate = dayjs(info.event.start).format('YYYY-MM-DD');

    if (selectedVendors.length === 1) {
      const vendorUUID = selectedVendors[0];
      const vendor = vendors.find(v => v.uuid === vendorUUID);
      if (!vendor || !vendor.work_hours) return;

      const { start_time, end_time, break_start, break_end } = vendor.work_hours;

      const eventStart = dayjs(`2000-01-01T${slotStart}`);
      const eventEnd = dayjs(`2000-01-01T${slotEnd}`);
      const workStart = dayjs(`2000-01-01T${start_time}`);
      const workEnd = dayjs(`2000-01-01T${end_time}`);
      const breakStartTime = dayjs(`2000-01-01T${break_start}`);
      const breakEndTime = dayjs(`2000-01-01T${break_end}`);

      const isWithinWorkingHours = eventStart.isSameOrAfter(workStart) && eventEnd.isSameOrBefore(workEnd);
      const isNotDuringBreak = eventEnd.isSameOrBefore(breakStartTime) || eventStart.isSameOrAfter(breakEndTime);

      if (isWithinWorkingHours && isNotDuringBreak) {
        const isAlreadySelected = selectedSlots.some(
          (slot) =>
            slot.service_id === service.uuid &&
            slot.start_time === dayjs(clicked.start).format('HH:mm:ss') &&
            slot.end_time === dayjs(clicked.end).format('HH:mm:ss') &&
            slot.vendor_id === vendorUUID &&
            slot.date === selectedDate
        );

        if (isAlreadySelected) {
          setSelectedSlots((prev) =>
            prev.filter(
              (slot) =>
                !(
                  slot.service_id === service.uuid &&
                  slot.start_time === dayjs(clicked.start).format('HH:mm:ss') &&
                  slot.end_time === dayjs(clicked.end).format('HH:mm:ss') &&
                  slot.vendor_id === vendorUUID &&
                  slot.date === selectedDate
                )
            )
          );

          const updatedEvents = events.map((event) => {
            if (
              dayjs(event.start).isSame(clicked.start) &&
              dayjs(event.end).isSame(clicked.end)
            ) {
              return {
                ...event,
                title: '',
                className: `slot-available`,
              };
            }
            return event;
          });

          setEvents(updatedEvents);
        } else {
          const updatedEvents = events.map((event) => {
            if (
              dayjs(event.start).isSame(clicked.start) &&
              dayjs(event.end).isSame(clicked.end)
            ) {
              return {
                ...event,
                title: `${vendor.first_name} ${vendor.last_name}\n${service.title}`,
                className: `slot-selected vendor-${vendor.uuid}`,
              };
            }
            return event;
          });

          setEvents(updatedEvents);

          const newSlot = {
            service_id: service.uuid ?? '',
            vendor_id: vendor.uuid ? vendor.uuid : '',
            show_all_vendors: showAllVendorsMap[calendarIdx] ?? 0,
            schedule_override: scheduleOverrideMap[calendarIdx] ?? 0,
            recommend_time: recommendTimeMap[calendarIdx] ?? 0,
            travel: null,
            start_time: dayjs(clicked.start).format('HH:mm:ss'),
            end_time: dayjs(clicked.end).format('HH:mm:ss'),
            date: selectedDate,
            est_time: null,
            distance: null,
            km_price: null,
          };

          setSelectedSlots((prev) => [...prev, newSlot]);
        }

        return;
      }

      return;
    }

    const isAlreadySelected = selectedSlots.find(
      (slot) =>
        slot.service_id === service.uuid &&
        slot.start_time === dayjs(clicked.start).format('HH:mm:ss') &&
        slot.end_time === dayjs(clicked.end).format('HH:mm:ss') &&
        slot.date === selectedDate
    );

    if (isAlreadySelected) {
      setSelectedSlots((prev) =>
        prev.filter(
          (slot) =>
            !(
              slot.service_id === service.uuid &&
              slot.start_time === dayjs(clicked.start).format('HH:mm:ss') &&
              slot.end_time === dayjs(clicked.end).format('HH:mm:ss') &&
              slot.date === selectedDate
            )
        )
      );

      const updatedEvents = events.map((event) => {
        if (
          dayjs(event.start).isSame(clicked.start) &&
          dayjs(event.end).isSame(clicked.end)
        ) {
          return {
            ...event,
            title: '',
            className: `slot-available`,
          };
        }
        return event;
      });

      setEvents(updatedEvents);
      return; // stop here — don't open vendor popup
    }

    // Else show vendor modal to assign one

    setClickedSlot(clicked);

    const matching = vendors.filter(vendor => {
      if (!vendor.work_hours) return false;

      const { start_time, end_time, break_start, break_end } = vendor.work_hours;

      const eventStart = dayjs(`2000-01-01T${slotStart}`);
      const eventEnd = dayjs(`2000-01-01T${slotEnd}`);
      const workStart = dayjs(`2000-01-01T${start_time}`);
      const workEnd = dayjs(`2000-01-01T${end_time}`);
      const breakStartTime = dayjs(`2000-01-01T${break_start}`);
      const breakEndTime = dayjs(`2000-01-01T${break_end}`);

      const isWithinWorkingHours = eventStart.isSameOrAfter(workStart) && eventEnd.isSameOrBefore(workEnd);
      const isNotDuringBreak = eventEnd.isSameOrBefore(breakStartTime) || eventStart.isSameOrAfter(breakEndTime);

      return isWithinWorkingHours && isNotDuringBreak;
    });

    if (matching.length === 1) {
      handleAssignVendor(matching[0], clicked);
    } else {
      setClickedSlot(clicked);
      setAvailableSlotVendors(matching);
      setShowVendorModal(true);
    }
  };

  const handleAssignVendor = (vendor: VendorData, slot: { start: string; end: string }) => {
    const updatedEvents = events.map((event) => {
      if (
        dayjs(event.start).isSame(slot.start) &&
        dayjs(event.end).isSame(slot.end)
      ) {
        return {
          ...event,
          title: `${vendor.first_name} ${vendor.last_name}\n${service.title}`,
          className: `slot-selected vendor-${vendor.uuid}`,
        };
      }
      return event;
    });

    setEvents(updatedEvents);

    const newSlot = {
      service_id: service.uuid ?? '',
      vendor_id: vendor.uuid ? vendor.uuid : '',
      show_all_vendors: showAllVendorsMap[calendarIdx] ?? 0,
      schedule_override: scheduleOverrideMap[calendarIdx] ?? 0,
      recommend_time: recommendTimeMap[calendarIdx] ?? 0,
      travel: null,
      start_time: dayjs(slot.start).format('HH:mm:ss'),
      end_time: dayjs(slot.end).format('HH:mm:ss'),
      date: dayjs(slot.start).format('YYYY-MM-DD'),
      est_time: null,
      distance: null,
      km_price: null,
    };
    setSelectedSlots((prev) => [...prev, newSlot]);

    setShowVendorModal(false);
  };

  const vendorColorStyles = Object.entries(vendorColors)
    .map(([uuid, color]) => `
    .vendor-${uuid}::before {
      background-color: ${color} !important;
    }
  `)
    .join('\n');


  return (
    <div className="mt-[20px] relative custom-scrollbar" style={{
      border: '2px solid #BBBBBB',
      borderRadius: '6px',
      maxHeight: 430,
      height: 430,
      overflowY: 'auto',
      width: '100%',
    }}>
      <FullCalendar
        plugins={[timeGridPlugin]}
        initialView="timeGridDay"
        slotDuration="00:15:00"
        slotLabelInterval="00:15:00"
        slotMinTime="00:00:00"
        slotMaxTime="24:00:00"
        allDaySlot={false}
        events={events}
        height="auto"
        dayHeaders={false}
        eventClick={onEventClick}
        selectable={true}
        editable={true}
        headerToolbar={{
          left: 'prev,next',
          center: 'title',
          right: ''
        }}
        titleFormat={{ weekday: 'short', day: 'numeric' }}
        datesSet={(arg) => {
          const calendarDate = dayjs(arg.start).format('YYYY-MM-DD');
          setCurrentDate(calendarDate);
        }}
        validRange={{
          start: dayjs().format("YYYY-MM-DD")
        }}
      />
      {showVendorModal && clickedSlot && (
        <div
          onClick={() => setShowVendorModal(false)}
          style={{ height: '-webkit-fill-available' }}
          className="sticky top-0 inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">

          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#EEEEEE] rounded-lg p-4 w-[300px] shadow-lg">
            {availableSlotVendors.length === 0 ? (
              <p className="text-gray-500">No vendors available at this time.</p>
            ) : (
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {availableSlotVendors.map((vendor) => {
                  const color = vendor.uuid ? vendorColors[vendor.uuid] || '#888' : '#888'; // fallback gray
                  return (
                    <li
                      key={vendor.uuid}
                      className="cursor-pointer p-2 flex items-center gap-1  hover:bg-gray-100"
                      onClick={() => handleAssignVendor(vendor, clickedSlot)}
                    >
                      <span
                        style={{ backgroundColor: color }}
                        className={`flex h-[16px] w-[5px]`}></span> <span className='text-[14px]'>{vendor.first_name} {vendor.last_name}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
      <style>{vendorColorStyles}</style>
    </div>
  );
}