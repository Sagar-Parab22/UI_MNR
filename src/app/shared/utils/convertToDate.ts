export function formatToDateTimeLocal(input: string): string {
    const date = new Date(input);
  
    if (isNaN(date.getTime())) {
      console.error('Invalid date input:', input);
      return '';
    }
  
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
  
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  }

  export function convertToIsoWithOffset(input: string): string {
    const localDate = new Date(input);
  
    // Format to "YYYY-MM-DDTHH:mm:ss+05:30"
    const pad = (n: number) => n.toString().padStart(2, '0');
  
    const year = localDate.getFullYear();
    const month = pad(localDate.getMonth() + 1);
    const day = pad(localDate.getDate());
    const hours = pad(localDate.getHours());
    const minutes = pad(localDate.getMinutes());
    const seconds = pad(localDate.getSeconds());
  
    const offsetMinutes = localDate.getTimezoneOffset();
    const offsetHours = pad(Math.floor(Math.abs(offsetMinutes) / 60));
    const offsetMins = pad(Math.abs(offsetMinutes) % 60);
    const offsetSign = offsetMinutes <= 0 ? '+' : '-';
  
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetMins}`;
  }