import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  setDurationLongBreak,
  setDurationSession,
  setDurationShortBreak,
  setNumberSessionLongBreak,
  toggleAutoStartBreak,
  toggleAutoStartSession,
} from "../../features/settings/settingsSlice";
import { Toast } from "../../components/toast";
import { type SettingsState } from "../../app/type";
import { DurationInput } from "../../components/durationInput";
import { AutoStart } from "../../components/autoStart";
import { useToast } from "../../hooks/useToast";

export const Settings = () => {
  const settings = useAppSelector((state) => state.settings);
  const dispatch = useAppDispatch();

  const { toast, showToast } = useToast();

  const prevSettingsRef = useRef<SettingsState>(settings);

  useEffect(() => {
    const prevSettings = prevSettingsRef.current;

    let message = "";

    if (settings.durationSession !== prevSettings.durationSession) {
      message = "Длительность фокус-сессии обновлена!";
    } else if (
      settings.durationShortBreak !== prevSettings.durationShortBreak
    ) {
      message = "Длительность короткого перерыва обновлена!";
    } else if (settings.durationLongBreak !== prevSettings.durationLongBreak) {
      message = "Длительность длинного перерыва обновлена!";
    } else if (
      settings.numberSessionLongBreak !== prevSettings.numberSessionLongBreak
    ) {
      message = "Количество сессий до длинного перерыва обновлено!";
    } else if (settings.autoStartBreak !== prevSettings.autoStartBreak) {
      message = settings.autoStartBreak
        ? "Автостарт перерыва включен!"
        : "Автостарт перерыва выключен!";
    } else if (settings.autoStartSession !== prevSettings.autoStartSession) {
      message = settings.autoStartSession
        ? "Автостарт сессии включен!"
        : "Автостарт сессии выключен!";
    }

    if (message) {
      showToast(message, 1500);
    }

    prevSettingsRef.current = settings;
  }, [settings, showToast]);

  return (
    <>
      <div className="grid justify-center mt-10">
        <h2 className="text-base font-light leading-6 text-[#0A0A0A]">
          Настройки
        </h2>

        <div className="mt-6">
          <div>
            <h2 className="text-base font-light leading-6 text-[#0A0A0A]">
              Длительность (минуты)
            </h2>
            <div className="flex gap-3 mt-3">
              <label className="flex flex-col gap-1 text-sm leading-5 text-[#0A0A0A]">
                Фокус
                <DurationInput
                  duration={Math.floor(settings.durationSession / 60)}
                  id="focus"
                  width={"w-full"}
                  onChange={(value) => dispatch(setDurationSession(value * 60))}
                />
              </label>
              <label className="flex flex-col gap-1 text-sm leading-5 text-[#0A0A0A]">
                Перерыв
                <DurationInput
                  duration={Math.floor(settings.durationShortBreak / 60)}
                  id="break"
                  width={"w-full"}
                  onChange={(value) =>
                    dispatch(setDurationShortBreak(value * 60))
                  }
                />
              </label>
              <label className="flex flex-col gap-1 text-sm leading-5 text-[#0A0A0A]">
                Длинный
                <DurationInput
                  duration={Math.floor(settings.durationLongBreak / 60)}
                  id="long"
                  width={"w-full"}
                  onChange={(value) =>
                    dispatch(setDurationLongBreak(value * 60))
                  }
                />
              </label>
            </div>

            <div className="flex justify-between items-center mt-6 bg-white border border-black/10 h-15.5 px-3 py-5.75 rounded-xl">
              <p className="text-sm font-medium leading-3.5 text-[#0A0A0A]">
                Сессий до длинного перерыва
              </p>
              <DurationInput
                duration={settings.numberSessionLongBreak}
                id="numberLongBreak"
                width={"w-1/5"}
                onChange={(value) => dispatch(setNumberSessionLongBreak(value))}
              />
            </div>

            <div className="mt-6">
              <h2 className="text-base font-medium leading-6 text-[#0A0A0A]">
                Автоматизация
              </h2>
              <div className="mt-3 pb-8">
                <AutoStart
                  isActive={settings.autoStartBreak}
                  onChange={() => dispatch(toggleAutoStartBreak())}
                >
                  Автостарт перерыва
                </AutoStart>
                <AutoStart
                  isActive={settings.autoStartSession}
                  onChange={() => dispatch(toggleAutoStartSession())}
                >
                  Автостарт фокус-сессии
                </AutoStart>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast.status && <Toast message={toast.message} />}
    </>
  );
};
