
import LegalPage from "@/components/LegalPage";

export const metadata = {
    title: "Refund and Return Policy | Ryka Restroom Cubicles",
    description:
        "Read the refund and return policy of Ryka Restroom Cubicles, including cancellation, returns, replacements and refund conditions.",
    alternates: { canonical: "/refund-and-return-policy" },
};

const sections = [
    {
        heading: "Overview",
        blocks: [
            {
                type: "p",
                text: "At Ryka Restroom Cubicles, we are committed to providing quality restroom cubicles, toilet partitions and related products. Please read this Refund and Return Policy carefully before placing an order.",
            },
            {
                type: "p",
                text: "Since many of our products may be customized or manufactured according to specific project requirements, certain restrictions may apply to cancellations, returns and refunds.",
            },
        ],
    },
    {
        heading: "Order Cancellation",
        blocks: [
            {
                type: "p",
                text: "Customers may request cancellation of an order by contacting us as soon as possible after placing it.",
            },
            {
                type: "ul",
                items: [
                    "Cancellation requests must be submitted before manufacturing, processing or procurement of materials begins.",
                    "Orders that have already entered the manufacturing or customization stage may not be eligible for cancellation.",
                    "Once an order has been dispatched, cancellation requests may not be accepted.",
                    "Any approved cancellation and applicable refund will be communicated to the customer.",
                ],
            },
        ],
    },
    {
        heading: "Return Eligibility",
        blocks: [
            {
                type: "p",
                text: "Returns may be considered only in specific circumstances and are subject to inspection and approval by Ryka Restroom Cubicles.",
            },
            {
                type: "p",
                text: "A return or replacement request may be considered in the following situations:",
            },
            {
                type: "ul",
                items: [
                    "The product received is damaged during transportation.",
                    "The product received is defective or has a manufacturing fault.",
                    "The product delivered is significantly different from the confirmed order specifications.",
                    "Incorrect products or materials have been supplied due to an error on our part.",
                ],
            },
            {
                type: "p",
                text: "Customized, made-to-order or specially manufactured products may not be eligible for return unless they are defective, damaged or incorrectly supplied by us.",
            },
        ],
    },
    {
        heading: "Non-Returnable Products",
        blocks: [
            {
                type: "p",
                text: "The following products and situations may not be eligible for return or refund:",
            },
            {
                type: "ul",
                items: [
                    "Custom-made or customized restroom cubicles manufactured according to customer specifications.",
                    "Products manufactured or supplied according to approved drawings, measurements or designs.",
                    "Products that have been installed, assembled, modified or used.",
                    "Products damaged due to improper handling, installation or maintenance after delivery.",
                    "Products returned without prior approval from our team.",
                    "Orders where the customer has approved the final specifications, dimensions, colour or design.",
                ],
            },
        ],
    },
    {
        heading: "Damaged or Defective Products",
        blocks: [
            {
                type: "p",
                text: "If you receive a damaged, defective or incorrect product, please notify us within 48 hours of delivery.",
            },
            {
                type: "p",
                text: "To help us review your request, please provide:",
            },
            {
                type: "ul",
                items: [
                    "Your order number or invoice details.",
                    "Clear photographs or videos showing the damaged or defective product.",
                    "A brief description of the issue.",
                    "Your contact details.",
                ],
            },
            {
                type: "p",
                text: "Our team will review the complaint and may arrange an inspection. Depending on the circumstances, we may offer a repair, replacement, or refund where applicable.",
            },
        ],
    },
    {
        heading: "Refund Policy",
        blocks: [
            {
                type: "p",
                text: "Refunds will be considered only for eligible orders and approved cancellation or return requests.",
            },
            {
                type: "p",
                text: "Once a refund is approved, the applicable amount will generally be processed through the original payment method or another mutually agreed payment method.",
            },
            {
                type: "p",
                text: "Refund processing time may depend on the payment provider, bank or financial institution. We will communicate the expected processing timeline after approval.",
            },
            {
                type: "p",
                text: "Any applicable deductions, including approved non-refundable charges or costs incurred for customized manufacturing, will be communicated to the customer before processing the refund.",
            },
        ],
    },
    {
        heading: "Replacement or Exchange",
        blocks: [
            {
                type: "p",
                text: "Where a product is found to be defective, damaged or incorrectly supplied due to our error, we may offer a replacement or exchange after reviewing the complaint.",
            },
            {
                type: "p",
                text: "Replacement arrangements will depend on product availability, manufacturing requirements and the nature of the reported issue.",
            },
        ],
    },
    {
        heading: "Return Shipping Costs",
        blocks: [
            {
                type: "p",
                text: "If a return is approved because of a manufacturing defect, transportation damage or an error attributable to us, the return or replacement shipping arrangements will be communicated by our team.",
            },
            {
                type: "p",
                text: "For other approved returns, any applicable transportation, handling or collection charges may be the customer's responsibility, subject to prior communication.",
            },
        ],
    },
    {
        heading: "How to Request a Return or Refund",
        blocks: [
            {
                type: "p",
                text: "To request a return, replacement, cancellation or refund, please contact our team using the details below.",
            },
            {
                type: "ul",
                items: [
                    "Email: rykarestroomcubicle@gmail.com",
                    "Website: toiletcubiclespartition.com",
                    "Mention your order number and reason for the request.",
                    "Attach photographs or supporting documents wherever applicable.",
                ],
            },
            {
                type: "p",
                text: "Our team will review your request and communicate the next steps. Please do not dispatch any product without receiving return authorization from us.",
            },
        ],
    },
    {
        heading: "Policy Changes",
        blocks: [
            {
                type: "p",
                text: "Ryka Restroom Cubicles reserves the right to update or modify this Refund and Return Policy at any time. Changes will be published on this page and will become effective once posted.",
            },
        ],
    },
    {
        heading: "Contact Us",
        blocks: [
            {
                type: "p",
                text: "If you have questions regarding refunds, returns, cancellations or replacements, please contact us:",
            },
            {
                type: "ul",
                items: [
                    "Company: Ryka Restroom Cubicles",
                    "Email: rykarestroomcubicle@gmail.com",
                    "Website: toiletcubiclespartition.com",
                ],
            },
        ],
    },
];

export default function RefundAndReturnPolicyPage() {
    return (
        <LegalPage
            title="Refund and Return Policy"
            lastUpdated="December 14, 2026"
            intro={[
                "At Ryka Restroom Cubicles, customer satisfaction is important to us. This policy explains the conditions under which order cancellations, returns, replacements and refunds may be accepted.",
            ]}
            sections={sections}
        />
    );
}
