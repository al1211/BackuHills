'use client';

// components/website/product/ProductTabs.tsx
// Product ke neeche ke kholne-band hone wale hisse:
// Description (Key Features, Size, Colour, Material & Care), Shipping & Delivery, Return Policies.
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { StoreProduct } from '@/app/types';
import { PRODUCT_PAGE } from '@/data/product';

interface ProductTabsProps {
  product: StoreProduct;
}

// Live site (production) par "TODO" wali lines customer ko nahi dikhengi.
// Development mein dikhti hain, taaki yaad rahe ki bharni hain.
const hideTodo = (lines: string[]) =>
  process.env.NODE_ENV === 'production' ? lines.filter((l) => !l.trim().startsWith('TODO')) : lines;

const headingClass = 'mb-2 text-lg font-medium text-white';
const bulletList = 'list-disc space-y-1.5 pl-5 marker:text-[#c9a87c]';

export const ProductTabs: React.FC<ProductTabsProps> = ({ product }) => {
  // Pehle Description khula rehta hai
  const [open, setOpen] = useState<Record<string, boolean>>({ description: true });
  const toggle = (id: string) => setOpen((prev) => ({ ...prev, [id]: !prev[id] }));

  const paragraphs = product.longDescription?.length
    ? product.longDescription
    : [product.description];
  const otherColours = (product.colors ?? []).filter((c) => c.name !== product.color);
  const shipping = hideTodo(PRODUCT_PAGE.shipping);
  const returns = hideTodo(PRODUCT_PAGE.returns);

  const items: { id: string; title: string; content: React.ReactNode }[] = [
    {
      id: 'description',
      title: PRODUCT_PAGE.tabs.description,
      content: (
        <div className="space-y-6 leading-relaxed text-[#a1a1aa]">
          <div className="space-y-3">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {product.highlights && product.highlights.length > 0 && (
            <section>
              <h3 className={headingClass}>Key Features</h3>
              <ul className={bulletList}>
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </section>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <section>
              <h3 className={headingClass}>Size Options</h3>
              <p>
                <span className="font-medium text-white">Available sizes:</span>{' '}
                {product.sizes.join(', ')}
              </p>
            </section>
          )}

          {product.color && (
            <section>
              <h3 className={headingClass}>Colour</h3>
              <p>{product.color}</p>
              {otherColours.length > 0 && (
                <p className="mt-1 text-sm text-[#71717a]">
                  Also available in: {otherColours.map((c) => c.name).join(', ')}
                </p>
              )}
            </section>
          )}

          <section>
            <h3 className={headingClass}>Material &amp; Care</h3>
            <ul className={bulletList}>
              <li>
                <span className="font-medium text-white">Material:</span>{' '}
                {product.material ?? 'Genuine leather'}
              </li>
              {PRODUCT_PAGE.care.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        </div>
      ),
    },
    ...(shipping.length > 0
      ? [
          {
            id: 'shipping',
            title: PRODUCT_PAGE.tabs.shipping,
            content: (
              <div className="space-y-3 leading-relaxed text-[#a1a1aa]">
                {shipping.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(returns.length > 0
      ? [
          {
            id: 'returns',
            title: PRODUCT_PAGE.tabs.returns,
            content: (
              <div className="space-y-3 leading-relaxed text-[#a1a1aa]">
                {returns.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="border-b border-[#2a2a2d]">
      {items.map((item) => {
        const isOpen = Boolean(open[item.id]);
        const buttonId = `tab-button-${item.id}`;
        const panelId = `tab-panel-${item.id}`;

        return (
          <div key={item.id} className="border-t border-[#2a2a2d]">
            <h2>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-xl font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
              >
                {item.title}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#a1a1aa] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h2>

            {/* Smooth khulna-band hona. Band hone par andar ka kuch bhi keyboard se nahi chhoo sakte (inert) */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-6">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};