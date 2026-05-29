import { useState } from 'react';
import { Select } from './select';
import { Label } from './label';
import { ErrorMessage, useFormikContext } from 'formik';

interface DatePickerProps {
  name: string;
  label?: string;
  required?: boolean;
  className?: string;
}

type DateValue = {
  day: string;
  month: string;
  year: string;
};

type DatePickerFormValues = Record<string, DateValue | undefined>;

const months = [
  'Січень',
  'Лютий',
  'Березень',
  'Квітень',
  'Травень',
  'Червень',
  'Липень',
  'Серпень',
  'Вересень',
  'Жовтень',
  'Листопад',
  'Грудень',
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => (currentYear - 18 - i).toString());

export const DatePicker = ({
  name,
  label,
  required = false,
  className = '',
}: DatePickerProps) => {
  const { values, setFieldValue } = useFormikContext<DatePickerFormValues>();
  const dateValue = values[name] || { day: '', month: '', year: '' };
  
  const [selectedMonth, setSelectedMonth] = useState(dateValue.month);
  const [selectedYear, setSelectedYear] = useState(dateValue.year);
  const [selectedDay, setSelectedDay] = useState(dateValue.day);

  // Calculate days in selected month
  const getDaysInMonth = (month: string, year: string) => {
    if (!month || !year) return 31; // Default to 31 if month/year not selected
    
    const monthNum = parseInt(month);
    const yearNum = parseInt(year);
    
    // February
    if (monthNum === 2) {
      // Check for leap year
      const isLeapYear = (yearNum % 4 === 0 && yearNum % 100 !== 0) || (yearNum % 400 === 0);
      return isLeapYear ? 29 : 28;
    }
    
    // Months with 30 days
    if ([4, 6, 9, 11].includes(monthNum)) {
      return 30;
    }
    
    // Months with 31 days
    return 31;
  };

  const daysInSelectedMonth = getDaysInMonth(selectedMonth, selectedYear);
  const days = Array.from({ length: daysInSelectedMonth }, (_, i) => (i + 1).toString());

  const getValidDay = (day: string, month: string, year: string) => {
    if (!day || !month || !year) return day;

    return parseInt(day) > getDaysInMonth(month, year) ? '' : day;
  };

  const handleDayChange = (day: string) => {
    setSelectedDay(day);
    setFieldValue(name, { day, month: selectedMonth, year: selectedYear });
  };

  const handleMonthChange = (month: string) => {
    const nextDay = getValidDay(selectedDay, month, selectedYear);
    setSelectedMonth(month);
    setSelectedDay(nextDay);
    setFieldValue(name, { day: nextDay, month, year: selectedYear });
  };

  const handleYearChange = (year: string) => {
    const nextDay = getValidDay(selectedDay, selectedMonth, year);
    setSelectedYear(year);
    setSelectedDay(nextDay);
    setFieldValue(name, { day: nextDay, month: selectedMonth, year });
  };

  return (
    <div className={className}>
      {label && (
        <Label htmlFor={name}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <div className="my-3 flex gap-2">
        <div className="flex-1">
          <Select
            name={`${name}.day`}
            placeholder="День"
            options={days.map((day) => ({ value: day, label: day }))}
            value={selectedDay}
            onChange={(e) => handleDayChange(e.target.value)}
          />
          <ErrorMessage
            name={`${name}.day`}
            component="p"
            className="mt-1 text-xs text-red-600"
          />
        </div>
        <div className="flex-1">
          <Select
            name={`${name}.month`}
            placeholder="Місяць"
            options={months.map((month, index) => ({
              value: (index + 1).toString(),
              label: month,
            }))}
            value={selectedMonth}
            onChange={(e) => handleMonthChange(e.target.value)}
          />
          <ErrorMessage
            name={`${name}.month`}
            component="p"
            className="mt-1 text-xs text-red-600"
          />
        </div>
        <div className="flex-1">
          <Select
            name={`${name}.year`}
            placeholder="Рік"
            options={years.map((year) => ({ value: year, label: year }))}
            value={selectedYear}
            onChange={(e) => handleYearChange(e.target.value)}
          />
          <ErrorMessage
            name={`${name}.year`}
            component="p"
            className="mt-1 text-xs text-red-600"
          />
        </div>
      </div>
    </div>
  );
};
