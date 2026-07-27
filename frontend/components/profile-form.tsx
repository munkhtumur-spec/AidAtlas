"use client";

import { useState } from "react";
import type { SyntheticEvent } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

type FundingNeed =
  | "full_ride"
  | "full_tuition"
  | "substantial_aid"
  | "some_aid"
  | "none";

type SavedProfile = {
  id: string;
};

type FormState = {
  name: string;
  country: string;
  gpa: string;
  gpaScale: string;
  sat: string;
  ielts: string;
  intendedMajor: string;
  fundingNeed: FundingNeed;
};

const initialForm: FormState = {
  name: "",
  country: "",
  gpa: "",
  gpaScale: "4",
  sat: "",
  ielts: "",
  intendedMajor: "",
  fundingNeed: "full_ride",
};

function optionalNumber(value: string): number | null {
  return value === "" ? null : Number(value);
}

export function ProfileForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function updateField<K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: SyntheticEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setIsSaving(true);
    setStatus("");

    const payload = {
      name: form.name.trim() || null,
      country: form.country.trim(),
      gpa: optionalNumber(form.gpa),
      gpa_scale: Number(form.gpaScale),
      sat: optionalNumber(form.sat),
      ielts: optionalNumber(form.ielts),
      intended_major: form.intendedMajor.trim(),
      funding_need: form.fundingNeed,
    };

    const existingProfileId =
      profileId ??
      window.localStorage.getItem("aidatlas-profile-id");

    const url = existingProfileId
      ? `${API_URL}/api/v1/profiles/${existingProfileId}`
      : `${API_URL}/api/v1/profiles`;

    try {
      const response = await fetch(url, {
        method: existingProfileId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("The profile could not be saved.");
      }

      const savedProfile =
        (await response.json()) as SavedProfile;

      setProfileId(savedProfile.id);

      window.localStorage.setItem(
        "aidatlas-profile-id",
        savedProfile.id,
      );

      setStatus("Profile saved successfully.");
    } catch (error) {
      if (error instanceof TypeError) {
        setStatus(
          "Could not connect to the AidAtlas API. Make sure the backend is running.",
        );
      } else {
        setStatus(
          error instanceof Error
            ? error.message
            : "The profile could not be saved.",
        );
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section
      id="applicant-profile"
      className="rounded-[2rem] border border-black/7 bg-white/85 p-6 shadow-sm backdrop-blur md:p-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
          Applicant profile
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          Build your admissions profile
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Save your academic information, intended major, and
          financial-aid requirement so AidAtlas can personalise
          college results.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-5 md:grid-cols-2"
      >
        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Name
          <input
            value={form.name}
            onChange={(event) =>
              updateField("name", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
            placeholder="Your full name"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Country
          <input
            required
            value={form.country}
            onChange={(event) =>
              updateField("country", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
            placeholder="Mongolia"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          GPA
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.gpa}
            onChange={(event) =>
              updateField("gpa", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
            placeholder="4.0"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          GPA scale
          <input
            required
            type="number"
            min="1"
            step="0.01"
            value={form.gpaScale}
            onChange={(event) =>
              updateField("gpaScale", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          SAT
          <input
            type="number"
            min="400"
            max="1600"
            value={form.sat}
            onChange={(event) =>
              updateField("sat", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
            placeholder="1360"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          IELTS
          <input
            type="number"
            min="0"
            max="9"
            step="0.5"
            value={form.ielts}
            onChange={(event) =>
              updateField("ielts", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
            placeholder="8.0"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Intended major
          <input
            required
            value={form.intendedMajor}
            onChange={(event) =>
              updateField("intendedMajor", event.target.value)
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
            placeholder="Civil Engineering"
          />
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Financial-aid need
          <select
            value={form.fundingNeed}
            onChange={(event) =>
              updateField(
                "fundingNeed",
                event.target.value as FundingNeed,
              )
            }
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal outline-none transition focus:border-emerald-800"
          >
            <option value="full_ride">Full ride</option>
            <option value="full_tuition">Full tuition</option>
            <option value="substantial_aid">
              Substantial aid
            </option>
            <option value="some_aid">Some aid</option>
            <option value="none">No aid required</option>
          </select>
        </label>

        <div className="flex flex-col gap-3 md:col-span-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-950 px-6 font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving
              ? "Saving..."
              : profileId
                ? "Update profile"
                : "Save profile"}
          </button>

          {status && (
            <p
              aria-live="polite"
              className="text-sm font-semibold text-slate-700"
            >
              {status}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}