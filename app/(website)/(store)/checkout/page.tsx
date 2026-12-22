'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Plus,
  Trash2,
  CheckCircle2,
  Home,
  Briefcase,
  Loader2,
  ShoppingBag,
} from 'lucide-react';

import { useCart } from '@/components/website/cart/CartProvider';
import { formatPrice } from '@/lib/format';
import {
  getAddresses,
  createAddress,
  setDefaultAddress,
  deleteAddress,
  type Address,
  type AddressPayload,
  type AddressType,
} from '@/lib/api/address';

const initialForm: AddressPayload = {
  fullName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  landmark: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  addressType: 'home',
  isDefault: false,
};

export default function CheckoutPage() {
  const router = useRouter();

  const { lines, count, subtotal } = useCart();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<AddressPayload>(initialForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [addressError, setAddressError] = useState('');
  const [formError, setFormError] = useState('');
  const [paymentNotice, setPaymentNotice] = useState('');

  const shipping = subtotal >= 5000 ? 0 : 200;
  const total = subtotal + shipping;

  // Fetch saved addresses
  const loadAddresses = async () => {
    try {
      setAddressError('');

      const response = await getAddresses();
      const savedAddresses = response.data.addresses;

      setAddresses(savedAddresses);

      const defaultAddress = savedAddresses.find(
        (address) => address.isDefault
      );

      setSelectedAddress(
        defaultAddress?.id || savedAddresses[0]?.id || ''
      );
    } catch (error) {
      console.error('Address fetch error:', error);
      setAddressError('Unable to load addresses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  // Form input handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create new address
  const handleAddAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSaving(true);
    setFormError('');

    try {
      const response = await createAddress(form);
      const newAddress = response.data.address;

      setAddresses((prev) => {
        if (newAddress.isDefault) {
          return [...prev.map((a) => ({ ...a, isDefault: false })), newAddress];
        }

        return [...prev, newAddress];
      });

      setSelectedAddress(newAddress.id);
      setForm(initialForm);
      setShowForm(false);
    } catch (error) {
      console.error('Create address error:', error);
      setFormError('Unable to save address. Please check your details.');
    } finally {
      setSaving(false);
    }
  };

  // Set default address
  const handleSetDefault = async (id: string) => {
    try {
      await setDefaultAddress(id);

      setAddresses((prev) =>
        prev.map((address) => ({
          ...address,
          isDefault: address.id === id,
        }))
      );

      setSelectedAddress(id);
    } catch (error) {
      console.error('Set default address error:', error);
      setAddressError('Unable to update default address.');
    }
  };

  // Delete address
  const handleDeleteAddress = async (id: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this address?'
    );

    if (!confirmed) return;

    try {
      await deleteAddress(id);

      const remaining = addresses.filter((address) => address.id !== id);

      setAddresses(remaining);

      if (selectedAddress === id) {
        const nextAddress =
          remaining.find((address) => address.isDefault) || remaining[0];

        setSelectedAddress(nextAddress?.id || '');
      }
    } catch (error) {
      console.error('Delete address error:', error);
      setAddressError('Unable to delete address.');
    }
  };

  const handleContinue = () => {
    if (!selectedAddress) {
      setAddressError('Please select a delivery address.');
      return;
    }

    // Razorpay integration will be connected here.
    setPaymentNotice(
      'Address selected successfully. Razorpay payment integration is the next step.'
    );
  };

  if (lines.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0d0d0f] px-4 text-white">
        <div className="text-center">
          <ShoppingBag className="mx-auto mb-5 h-14 w-14 text-[#c9a87c]" />

          <h1 className="font-serif text-3xl">Your Cart is Empty</h1>

          <p className="mt-3 text-sm text-[#a1a1aa]">
            Add products before proceeding to checkout.
          </p>

          <Link
            href="/store"
            className="mt-7 inline-flex items-center gap-2 bg-[#c9a87c] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-[#0d0d0f] hover:bg-[#d8ba91]"
          >
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0d0d0f] flex items-center px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 border-b border-[#2a2a2d] pb-6">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#c9a87c]">
            Almost There
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            Checkout
          </h1>

          <p className="mt-3 text-sm text-[#a1a1aa]">
            Complete your delivery details to continue.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">

          {/* Left Section */}
          <section className="space-y-8">

            {/* Address Section */}
            <div className="border border-[#2a2a2d] p-5 sm:p-8">

              <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-[#c9a87c]" />

                    <h2 className="font-serif text-2xl">
                      Delivery Address
                    </h2>
                  </div>

                  <p className="mt-2 text-xs text-[#71717a]">
                    Select where you want your order delivered.
                  </p>
                </div>

                {!showForm && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(true);
                      setFormError('');
                    }}
                    className="flex shrink-0 items-center gap-2 border border-[#3f3f46] px-3 py-2 text-xs text-[#c9a87c] transition-colors hover:border-[#c9a87c]"
                  >
                    <Plus size={15} />
                    Add New
                  </button>
                )}
              </div>

              {addressError && (
                <div
                  role="alert"
                  className="mb-5 border border-red-900 bg-red-950/30 p-3 text-sm text-red-400"
                >
                  {addressError}
                  <button
                    type="button"
                    onClick={loadAddresses}
                    className="ml-3 underline"
                  >
                    Retry
                  </button>
                </div>
              )}

              {loading ? (
                <div className="flex items-center justify-center gap-3 py-12 text-sm text-[#a1a1aa]">
                  <Loader2 className="h-5 w-5 animate-spin text-[#c9a87c]" />
                  Loading addresses...
                </div>
              ) : (
                <>
                  {/* Saved Addresses */}
                  <div className="space-y-4">
                    {addresses.map((address) => {
                      const selected = selectedAddress === address.id;

                      return (
                        <div
                          key={address.id}
                          onClick={() => setSelectedAddress(address.id)}
                          className={`cursor-pointer border p-4 transition-colors ${
                            selected
                              ? 'border-[#c9a87c] bg-[#c9a87c]/5'
                              : 'border-[#2a2a2d] hover:border-[#52525b]'
                          }`}
                        >
                          <div className="flex items-start gap-4">

                            <div className="pt-1">
                              <div
                                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                  selected
                                    ? 'border-[#c9a87c] bg-[#c9a87c]'
                                    : 'border-[#71717a]'
                                }`}
                              >
                                {selected && (
                                  <CheckCircle2
                                    size={14}
                                    className="text-[#0d0d0f]"
                                  />
                                )}
                              </div>
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-medium">
                                  {address.fullName}
                                </span>

                                <span className="flex items-center gap-1 bg-[#2a2a2d] px-2 py-1 text-[10px] uppercase tracking-wider text-[#c9a87c]">
                                  {address.addressType === 'home' ? (
                                    <Home size={11} />
                                  ) : (
                                    <Briefcase size={11} />
                                  )}
                                  {address.addressType}
                                </span>

                                {address.isDefault && (
                                  <span className="text-[10px] uppercase tracking-wider text-emerald-400">
                                    Default
                                  </span>
                                )}
                              </div>

                              <p className="mt-2 text-sm text-[#a1a1aa]">
                                {address.addressLine1}
                                {address.addressLine2 &&
                                  `, ${address.addressLine2}`}
                              </p>

                              {address.landmark && (
                                <p className="mt-1 text-xs text-[#71717a]">
                                  Landmark: {address.landmark}
                                </p>
                              )}

                              <p className="mt-1 text-sm text-[#a1a1aa]">
                                {address.city}, {address.state} -{' '}
                                {address.postalCode}
                              </p>

                              <p className="mt-2 text-xs text-[#71717a]">
                                Phone: {address.phone}
                              </p>

                              <div className="mt-4 flex flex-wrap gap-4">
                                {!address.isDefault && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleSetDefault(address.id);
                                    }}
                                    className="text-xs text-[#c9a87c] hover:underline"
                                  >
                                    Set as default
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteAddress(address.id);
                                  }}
                                  className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                                >
                                  <Trash2 size={12} />
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!showForm && addresses.length === 0 && (
                    <div className="border border-dashed border-[#3f3f46] py-10 text-center">
                      <MapPin className="mx-auto mb-3 h-8 w-8 text-[#71717a]" />

                      <p className="text-sm text-[#a1a1aa]">
                        No saved addresses found.
                      </p>

                      <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="mt-4 text-sm text-[#c9a87c] hover:underline"
                      >
                        Add your first address
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* New Address Form */}
              {showForm && (
                <form
                  onSubmit={handleAddAddress}
                  className="mt-7 border-t border-[#2a2a2d] pt-7"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="font-serif text-xl">
                      Add New Address
                    </h3>

                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setFormError('');
                      }}
                      className="text-xs text-[#a1a1aa] hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {[
                      { name: 'fullName', label: 'Full Name', required: true },
                      { name: 'phone', label: 'Phone Number', required: true },
                      { name: 'addressLine1', label: 'Address Line 1', required: true },
                      { name: 'addressLine2', label: 'Address Line 2', required: false },
                      { name: 'landmark', label: 'Landmark', required: false },
                      { name: 'city', label: 'City', required: true },
                      { name: 'state', label: 'State', required: true },
                      { name: 'postalCode', label: 'Postal Code', required: true },
                    ].map((field) => (
                      <div
                        key={field.name}
                        className={
                          field.name === 'addressLine1' ||
                          field.name === 'addressLine2'
                            ? 'sm:col-span-2'
                            : ''
                        }
                      >
                        <label
                          htmlFor={field.name}
                          className="mb-2 block text-xs uppercase tracking-wider text-[#a1a1aa]"
                        >
                          {field.label}
                          {field.required && (
                            <span className="ml-1 text-red-400">*</span>
                          )}
                        </label>

                        <input
                          id={field.name}
                          name={field.name}
                          type="text"
                          required={field.required}
                          value={
                            form[field.name as keyof AddressPayload] as string
                          }
                          onChange={handleChange}
                          className="h-12 w-full border border-[#3f3f46] bg-[#171719] px-4 text-sm text-white outline-none transition-colors placeholder:text-[#71717a] focus:border-[#c9a87c]"
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                        />
                      </div>
                    ))}

                    <div>
                      <label
                        htmlFor="addressType"
                        className="mb-2 block text-xs uppercase tracking-wider text-[#a1a1aa]"
                      >
                        Address Type
                      </label>

                      <select
                        id="addressType"
                        name="addressType"
                        value={form.addressType}
                        onChange={handleChange}
                        className="h-12 w-full border border-[#3f3f46] bg-[#171719] px-4 text-sm text-white outline-none focus:border-[#c9a87c]"
                      >
                        <option value="home">Home</option>
                        <option value="work">Work</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="country"
                        className="mb-2 block text-xs uppercase tracking-wider text-[#a1a1aa]"
                      >
                        Country
                      </label>

                      <input
                        id="country"
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                        required
                        className="h-12 w-full border border-[#3f3f46] bg-[#171719] px-4 text-sm text-white outline-none focus:border-[#c9a87c]"
                      />
                    </div>

                  </div>

                  <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-[#a1a1aa]">
                    <input
                      type="checkbox"
                      checked={Boolean(form.isDefault)}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          isDefault: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-[#c9a87c]"
                    />
                    Set as default address
                  </label>

                  {formError && (
                    <p role="alert" className="mt-4 text-sm text-red-400">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="mt-7 flex h-12 w-full items-center justify-center gap-2 bg-[#c9a87c] text-xs font-semibold uppercase tracking-widest text-[#0d0d0f] transition-colors hover:bg-[#d8ba91] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
                  >
                    {saving ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        Save Address
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </section>

          {/* Order Summary */}
          <aside className="h-fit border border-[#2a2a2d] bg-[#171719] p-6 sm:p-8">

            <h2 className="font-serif text-2xl">
              Order Summary
            </h2>

            <div className="mt-7 space-y-5 border-b border-[#2a2a2d] pb-6">
              {lines.map((line) => (
                <div key={line.key} className="flex gap-4">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-[#2a2a2d]">
                    {line.image && (
                      <img
                        src={line.image}
                        alt={line.title}
                        className="h-full w-full object-cover"
                      />
                    )}

                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c9a87c] px-1 text-[10px] font-semibold text-[#0d0d0f]">
                      {line.qty}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm text-white">
                      {line.title}
                    </p>

                    {line.size && (
                      <p className="mt-1 text-xs text-[#71717a]">
                        Size: {line.size}
                      </p>
                    )}

                    <p className="mt-2 text-sm text-[#c9a87c]">
                      {formatPrice(line.price * line.qty)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-b border-[#2a2a2d] py-6 text-sm">
              <div className="flex justify-between text-[#a1a1aa]">
                <span>Subtotal ({count} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#a1a1aa]">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-[#71717a]">
                  Free shipping on orders above ₹5,000.
                </p>
              )}
            </div>

            <div className="flex justify-between py-6">
              <span className="text-sm font-medium">Total</span>

              <span className="text-lg font-semibold text-[#c9a87c]">
                {formatPrice(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!selectedAddress || loading || saving}
              className="flex w-full items-center justify-center gap-3 bg-[#c9a87c] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0d0d0f] transition-colors hover:bg-[#d8ba91] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue to Payment
              <ArrowRight size={16} />
            </button>

            {paymentNotice && (
              <p
                role="status"
                className="mt-4 border border-[#c9a87c]/30 bg-[#c9a87c]/5 p-3 text-xs leading-5 text-[#c9a87c]"
              >
                {paymentNotice}
              </p>
            )}

            <Link
              href="/cart"
              className="mt-5 flex items-center justify-center gap-2 text-xs text-[#a1a1aa] transition-colors hover:text-[#c9a87c]"
            >
              <ArrowLeft size={14} />
              Back to Cart
            </Link>

          </aside>
        </div>
      </div>
    </main>
  );
}