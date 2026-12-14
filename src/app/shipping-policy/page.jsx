
import LegalPage from "@/components/LegalPage";

export const metadata = {
    title: "Shipping Policy | Ryka Restroom Cubicles",
    description:
        "Learn about shipping, delivery timelines, transportation, order processing and delivery conditions at Ryka Restroom Cubicles.",
    alternates: { canonical: "/shipping-policy" },
};

const sections = [
    {
        heading: "Overview",
        blocks: [
            {
                type: "p",
                text: "At Ryka Restroom Cubicles, we aim to ensure that all products are properly prepared, packaged and delivered to our customers. This Shipping Policy explains our order processing, dispatch and delivery procedures.",
            },
            {
                type: "p",
                text: "We supply restroom cubicles, toilet partitions and related products for commercial, institutional and other project requirements. Shipping arrangements may vary depending on the product type, order quantity, customization and delivery location.",
            },
        ],
    },
    {
        heading: "Order Processing",
        blocks: [
            {
                type: "p",
                text: "Orders are processed after confirmation of the order details, product specifications, applicable payment and other required information.",
            },
            {
                type: "p",
                text: "For customized or made-to-order products, processing and manufacturing will begin after the necessary specifications, drawings, measurements and other details have been approved by the customer.",
            },
            {
                type: "p",
                text: "Processing time may vary depending on the complexity of the order, availability of materials and manufacturing requirements.",
            },
        ],
    },
    {
        heading: "Shipping and Delivery Locations",
        blocks: [
            {
                type: "p",
                text: "Ryka Restroom Cubicles may arrange deliveries to various locations across India, subject to service availability, transportation arrangements and project requirements.",
            },
            {
                type: "p",
                text: "Delivery availability for remote locations, restricted areas or locations with special transportation requirements will be confirmed during order processing.",
            },
            {
                type: "p",
                text: "For bulk orders and large project deliveries, transportation arrangements will be discussed and mutually confirmed with the customer.",
            },
        ],
    },
    {
        heading: "Estimated Delivery Time",
        blocks: [
            {
                type: "p",
                text: "Delivery timelines depend on product availability, manufacturing time, order quantity, customization requirements, transportation availability and the delivery destination.",
            },
            {
                type: "p",
                text: "An estimated dispatch or delivery schedule will be communicated to the customer after order confirmation.",
            },
            {
                type: "p",
                text: "Please note that delivery estimates are indicative and may change due to unforeseen circumstances such as transportation delays, weather conditions, public holidays or other operational issues.",
            },
        ],
    },
    {
        heading: "Shipping Charges",
        blocks: [
            {
                type: "p",
                text: "Shipping and transportation charges may vary depending on the size, weight, quantity and destination of the order.",
            },
            {
                type: "p",
                text: "Applicable shipping or transportation costs will be communicated to the customer during the quotation or order confirmation process.",
            },
            {
                type: "p",
                text: "Any additional charges for special handling, unloading or other delivery requirements will be discussed with the customer wherever applicable.",
            },
        ],
    },
    {
        heading: "Order Dispatch",
        blocks: [
            {
                type: "p",
                text: "Products will be prepared for dispatch after completion of the applicable manufacturing, quality checks, packaging and order processing procedures.",
            },
            {
                type: "p",
                text: "Customers may be informed about dispatch details and transportation arrangements through available communication channels such as email or phone.",
            },
            {
                type: "p",
                text: "Where applicable, shipment or transporter details may be shared to help customers coordinate delivery.",
            },
        ],
    },
    {
        heading: "Delivery Inspection",
        blocks: [
            {
                type: "p",
                text: "Customers are requested to inspect the delivered products at the time of receipt, wherever possible.",
            },
            {
                type: "p",
                text: "If any visible damage, shortage or incorrect items are noticed, please record the issue and notify our team within 48 hours of delivery.",
            },
            {
                type: "p",
                text: "Photographs, delivery documents and other relevant evidence may be requested to help us investigate and resolve the issue.",
            },
        ],
    },
    {
        heading: "Incorrect Shipping Information",
        blocks: [
            {
                type: "p",
                text: "Customers are responsible for providing complete and accurate delivery information, including the recipient's name, address, contact number and any special delivery instructions.",
            },
            {
                type: "p",
                text: "Ryka Restroom Cubicles will not be responsible for delays or additional transportation costs caused by incorrect or incomplete delivery information provided by the customer. Any resulting additional charges will be communicated to the customer.",
            },
        ],
    },
    {
        heading: "Delivery Delays",
        blocks: [
            {
                type: "p",
                text: "Although we make reasonable efforts to meet the estimated delivery schedule, delays may occur due to circumstances beyond our control.",
            },
            {
                type: "ul",
                items: [
                    "Transportation or logistics delays.",
                    "Weather conditions or natural events.",
                    "Government restrictions or regulatory requirements.",
                    "Public holidays or operational disruptions.",
                    "Unavailability of materials or manufacturing delays.",
                    "Other unforeseen circumstances affecting dispatch or delivery.",
                ],
            },
            {
                type: "p",
                text: "If we become aware of a significant delay, we will make reasonable efforts to inform the customer and provide an updated delivery estimate.",
            },
        ],
    },
    {
        heading: "Installation and Unloading",
        blocks: [
            {
                type: "p",
                text: "Unless specifically included in the confirmed quotation or order agreement, transportation charges do not automatically include unloading, installation, fitting or on-site labour.",
            },
            {
                type: "p",
                text: "Any installation, unloading or additional on-site services will be provided only where agreed upon separately with the customer.",
            },
        ],
    },
    {
        heading: "Contact Us",
        blocks: [
            {
                type: "p",
                text: "For questions regarding order processing, shipping, dispatch or delivery, please contact our team:",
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
    {
        heading: "Changes to This Shipping Policy",
        blocks: [
            {
                type: "p",
                text: "Ryka Restroom Cubicles reserves the right to update or modify this Shipping Policy at any time. Any changes will be published on this page and will take effect once posted.",
            },
        ],
    },
];

export default function ShippingPolicyPage() {
    return (
        <LegalPage
            title="Shipping Policy"
            lastUpdated="December 14, 2026"
            intro={[
                "This Shipping Policy describes how Ryka Restroom Cubicles handles order processing, product dispatch, transportation and delivery of products purchased or ordered through our business.",
            ]}
            sections={sections}
        />
    );
}
