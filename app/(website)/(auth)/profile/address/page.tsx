"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
    Plus,
    MapPin,
    Home,
    BriefcaseBusiness,
    ArrowLeft,
    Pencil,
    Trash2,
    Star,
    X,
    Loader2,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";
import Link from "next/link";

import { useAddress } from "@/hooks/useAddress";
import type {
    Address,
    AddressPayload,
    AddressType,
} from "@/lib/api/address";

const initialForm = {
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    landmark: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    addressType: "home" as AddressType,
    isDefault: false,
};

export default function AddressPage() {
    const {
        addresses,
        loading,
        error,
        fetchAddresses,
        addAddress,
        editAddress,
        changeDefaultAddress,
        removeAddress,
        clearError,
    } = useAddress();

    const [showForm, setShowForm] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);
    const [saving, setSaving] = useState(false);
    const [actionId, setActionId] = useState<string | null>(null);
    const [success, setSuccess] = useState("");
    const [formError, setFormError] = useState("");

    const [form, setForm] = useState(initialForm);

    useEffect(() => {
        fetchAddresses();
    }, [fetchAddresses]);

    // Open Add Form
    const openAddForm = () => {
        setEditingAddress(null);
        setForm(initialForm);
        setFormError("");
        setSuccess("");
        clearError();
        setShowForm(true);
    };

    // Open Edit Form
    const openEditForm = (address: Address) => {
        setEditingAddress(address);

        setForm({
            fullName: address.fullName,
            phone: address.phone,
            addressLine1: address.addressLine1,
            addressLine2: address.addressLine2 || "",
            landmark: address.landmark || "",
            city: address.city,
            state: address.state,
            postalCode: address.postalCode,
            country: address.country,
            addressType: address.addressType,
            isDefault: address.isDefault,
        });

        setFormError("");
        setSuccess("");
        clearError();
        setShowForm(true);
    };

    // Handle Input Change
    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? (e.target as HTMLInputElement).checked
                    : value,
        }));
    };

    // Close Form
    const closeForm = () => {
        if (saving) return;

        setShowForm(false);
        setEditingAddress(null);
        setForm(initialForm);
        setFormError("");
    };

    // Submit Address
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setFormError("");
        setSuccess("");

        if (!/^\d{10}$/.test(form.phone.trim())) {
            setFormError("Please enter a valid 10-digit phone number.");
            return;
        }

        if (!/^\d{6}$/.test(form.postalCode.trim())) {
            setFormError("Please enter a valid 6-digit postal code.");
            return;
        }

        const payload: AddressPayload = {
            fullName: form.fullName.trim(),
            phone: form.phone.trim(),
            addressLine1: form.addressLine1.trim(),
            addressLine2: form.addressLine2.trim(),
            landmark: form.landmark.trim(),
            city: form.city.trim(),
            state: form.state.trim(),
            postalCode: form.postalCode.trim(),
            country: form.country.trim(),
            addressType: form.addressType,
            isDefault: form.isDefault,
        };

        try {
            setSaving(true);

            if (editingAddress) {
                await editAddress(editingAddress.id, payload);
                setSuccess("Address updated successfully.");
            } else {
                await addAddress(payload);
                setSuccess("Address added successfully.");
            }

            setShowForm(false);
            setEditingAddress(null);
            setForm(initialForm);
        } catch {
            setFormError("Unable to save address. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    // Set Default Address
    const handleDefaultAddress = async (id: string) => {
        try {
            setActionId(id);
            setSuccess("");

            await changeDefaultAddress(id);

            setSuccess("Default address updated successfully.");
        } catch {
            setFormError("Unable to update default address.");
        } finally {
            setActionId(null);
        }
    };

    // Delete Address
    const handleDeleteAddress = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this address?"
        );

        if (!confirmed) return;

        try {
            setActionId(id);
            setSuccess("");

            await removeAddress(id);

            setSuccess("Address deleted successfully.");
        } catch {
            setFormError("Unable to delete address.");
        } finally {
            setActionId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#faf9f6] px-4 py-10 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9b7954]">
                        My Account
                    </p>

                    <h1 className="text-3xl font-semibold tracking-tight text-[#25211d] sm:text-4xl">
                        My Addresses
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Manage your saved delivery addresses.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#ded8cf] bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        <Home size={17} />
                        Home
                    </Link>

                    <Link
                        href="/profile"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#ded8cf] bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        <ArrowLeft size={17} />
                        Back to Profile
                    </Link>

                    <button
                        onClick={openAddForm}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29231d] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#493b2e]"
                    >
                        <Plus size={18} />
                        Add New Address
                    </button>
                </div>
            </div>
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9b7954]">
                            My Account
                        </p>

                        <h1 className="text-3xl font-semibold tracking-tight text-[#25211d] sm:text-4xl">
                            My Addresses
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Manage your saved delivery addresses.
                        </p>
                    </div>

                    <button
                        onClick={openAddForm}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29231d] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#493b2e]"
                    >
                        <Plus size={18} />
                        Add New Address
                    </button>
                </div>

                {/* Success Message */}
                {success && (
                    <div className="mb-6 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                        <CheckCircle2 size={18} />
                        {success}
                    </div>
                )}

                {/* Error Message */}
                {(error || formError) && (
                    <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        <AlertCircle size={18} />
                        {formError || error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="flex min-h-[250px] items-center justify-center">
                        <Loader2 className="h-8 w-8 animate-spin text-[#98734e]" />
                    </div>
                )}

                {/* Empty State */}
                {!loading && addresses.length === 0 && (
                    <div className="rounded-2xl border border-[#e9e4dc] bg-white px-6 py-16 text-center shadow-sm">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eee8df] text-[#795b3c]">
                            <MapPin size={30} />
                        </div>

                        <h2 className="mt-5 text-xl font-semibold text-[#25211d]">
                            No addresses saved yet
                        </h2>

                        <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                            Add your delivery address to make your future purchases easier.
                        </p>

                        <button
                            onClick={openAddForm}
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#29231d] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#493b2e]"
                        >
                            <Plus size={18} />
                            Add Your First Address
                        </button>
                    </div>
                )}

                {/* Address Cards */}
                {!loading && addresses.length > 0 && (
                    <div className="grid gap-5 md:grid-cols-2">
                        {addresses.map((address) => (
                            <div
                                key={address.id}
                                className={`rounded-2xl border bg-white p-6 shadow-sm transition ${address.isDefault
                                        ? "border-[#98734e]"
                                        : "border-[#e9e4dc]"
                                    }`}
                            >
                                {/* Card Header */}
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eee8df] text-[#795b3c]">
                                            {address.addressType === "home" ? (
                                                <Home size={20} />
                                            ) : (
                                                <BriefcaseBusiness size={20} />
                                            )}
                                        </div>

                                        <div>
                                            <h3 className="font-semibold capitalize text-[#25211d]">
                                                {address.addressType} Address
                                            </h3>

                                            <p className="mt-0.5 text-xs text-gray-400">
                                                {address.fullName}
                                            </p>
                                        </div>
                                    </div>

                                    {address.isDefault && (
                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#f5eee5] px-3 py-1 text-xs font-medium text-[#795b3c]">
                                            <Star size={12} fill="currentColor" />
                                            Default
                                        </span>
                                    )}
                                </div>

                                {/* Address Details */}
                                <div className="mt-6 space-y-2 text-sm leading-relaxed text-gray-600">
                                    <p className="font-medium text-[#25211d]">
                                        {address.fullName}
                                    </p>

                                    <p>{address.phone}</p>

                                    <p>{address.addressLine1}</p>

                                    {address.addressLine2 && (
                                        <p>{address.addressLine2}</p>
                                    )}

                                    {address.landmark && (
                                        <p>Landmark: {address.landmark}</p>
                                    )}

                                    <p>
                                        {address.city}, {address.state} - {address.postalCode}
                                    </p>

                                    <p>{address.country}</p>
                                </div>

                                {/* Actions */}
                                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#eee9e2] pt-5">
                                    <button
                                        onClick={() => openEditForm(address)}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#ded8cf] px-4 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                                    >
                                        <Pencil size={14} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDeleteAddress(address.id)}
                                        disabled={actionId === address.id}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-4 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <Trash2 size={14} />
                                        Delete
                                    </button>

                                    {!address.isDefault && (
                                        <button
                                            onClick={() => handleDefaultAddress(address.id)}
                                            disabled={actionId === address.id}
                                            className="ml-auto text-xs font-semibold text-[#98734e] transition hover:text-[#493b2e] disabled:opacity-50"
                                        >
                                            {actionId === address.id
                                                ? "Updating..."
                                                : "Set as Default"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Add / Edit Address Modal */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

                            {/* Modal Header */}
                            <div className="flex items-center justify-between border-b border-[#eee9e2] px-6 py-5 sm:px-8">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b7954]">
                                        My Account
                                    </p>

                                    <h2 className="mt-1 text-xl font-semibold text-[#25211d]">
                                        {editingAddress ? "Edit Address" : "Add New Address"}
                                    </h2>
                                </div>

                                <button
                                    onClick={closeForm}
                                    disabled={saving}
                                    className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black"
                                >
                                    <X size={21} />
                                </button>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="p-6 sm:p-8">
                                <div className="grid gap-5 sm:grid-cols-2">

                                    {/* Full Name */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Full Name *
                                        </label>

                                        <input
                                            required
                                            name="fullName"
                                            value={form.fullName}
                                            onChange={handleChange}
                                            placeholder="Enter full name"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Phone Number *
                                        </label>

                                        <input
                                            required
                                            name="phone"
                                            type="tel"
                                            maxLength={10}
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="10-digit phone number"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Address Line 1 */}
                                    <div className="sm:col-span-2">
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Address Line 1 *
                                        </label>

                                        <input
                                            required
                                            name="addressLine1"
                                            value={form.addressLine1}
                                            onChange={handleChange}
                                            placeholder="House number, street name"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Address Line 2 */}
                                    <div className="sm:col-span-2">
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Address Line 2
                                        </label>

                                        <input
                                            name="addressLine2"
                                            value={form.addressLine2}
                                            onChange={handleChange}
                                            placeholder="Area, locality (optional)"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Landmark */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Landmark
                                        </label>

                                        <input
                                            name="landmark"
                                            value={form.landmark}
                                            onChange={handleChange}
                                            placeholder="Nearby landmark"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* City */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            City *
                                        </label>

                                        <input
                                            required
                                            name="city"
                                            value={form.city}
                                            onChange={handleChange}
                                            placeholder="Enter city"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* State */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            State *
                                        </label>

                                        <input
                                            required
                                            name="state"
                                            value={form.state}
                                            onChange={handleChange}
                                            placeholder="Enter state"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Postal Code */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Postal Code *
                                        </label>

                                        <input
                                            required
                                            name="postalCode"
                                            maxLength={6}
                                            value={form.postalCode}
                                            onChange={handleChange}
                                            placeholder="6-digit PIN code"
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Country */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Country *
                                        </label>

                                        <input
                                            required
                                            name="country"
                                            value={form.country}
                                            onChange={handleChange}
                                            className="w-full rounded-lg border border-[#e5e0d8] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e] focus:ring-2 focus:ring-[#98734e]/10"
                                        />
                                    </div>

                                    {/* Address Type */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Address Type *
                                        </label>

                                        <select
                                            name="addressType"
                                            value={form.addressType}
                                            onChange={handleChange}
                                            className="w-full rounded-lg border border-[#e5e0d8] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#98734e]"
                                        >
                                            <option value="home">Home</option>
                                            <option value="work">Work</option>
                                        </select>
                                    </div>

                                </div>

                                {/* Default Checkbox */}
                                <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-lg bg-[#faf9f6] p-4">
                                    <input
                                        type="checkbox"
                                        name="isDefault"
                                        checked={form.isDefault}
                                        onChange={handleChange}
                                        className="h-4 w-4 accent-[#795b3c]"
                                    />

                                    <span className="text-sm text-gray-700">
                                        Set as my default delivery address
                                    </span>
                                </label>

                                {/* Form Error */}
                                {formError && (
                                    <p className="mt-4 text-sm text-red-600">
                                        {formError}
                                    </p>
                                )}

                                {/* Buttons */}
                                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#eee9e2] pt-6 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={closeForm}
                                        disabled={saving}
                                        className="rounded-lg border border-[#ded8cf] px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29231d] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#493b2e] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {saving && (
                                            <Loader2 size={16} className="animate-spin" />
                                        )}

                                        {saving
                                            ? "Saving..."
                                            : editingAddress
                                                ? "Update Address"
                                                : "Save Address"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}