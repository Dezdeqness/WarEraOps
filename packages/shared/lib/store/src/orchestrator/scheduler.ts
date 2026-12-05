type Timer = ReturnType<typeof setTimeout>;

export interface Scheduler {
  schedule(id: string, delay: number, callback: () => void): void;

  cancel(id: string): void;
  cancelAll(): void;
  has(id: string): boolean;
}

export function createScheduler(): Scheduler {
  const timers = new Map<string, Timer>();

  function cancel(id: string): void {
    const timer = timers.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      timers.delete(id);
    }
  }

  function schedule(id: string, delay: number, callback: () => void): void {
    cancel(id);

    const timer = setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);

    timers.set(id, timer);
  }

  function cancelAll(): void {
    for (const timer of timers.values()) {
      clearTimeout(timer);
    }

    timers.clear();
  }

  function has(id: string): boolean {
    return timers.has(id);
  }

  return {
    schedule,
    cancel,
    cancelAll,
    has,
  };
}
