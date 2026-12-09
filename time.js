export function getRelativeTime(value) {
  // Check if value is not empty
  if (!value) {
    return "";
  }

  const timestamp = new Date(value).getTime();

  // check is timestamp is valid
  if (!Number.isFinite(timestamp)) {
    return "";
  }

  // Calculate time Difference
  const timeDiff = Date.now() - timestamp;

  //convert miliseconds to minutes
  const minutes = Math.max(0, Math.floor(timeDiff / 60000));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(minutes / 1440);

  // Format relative time
    if (minutes < 1) {
    return "now";
  }

    if (minutes < 60) {
    return `${minutes}m`;
    }

    if (minutes < 1440) {
    return `${hours}h`;
    }

    if (days < 30) {
    return `${days}d`;
    }

    return "";
}
