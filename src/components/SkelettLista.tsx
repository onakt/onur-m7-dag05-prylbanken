// Bonusuppgift: En skelettlista som ska visas medan data laddas.

import SkelettKort from "./SkelettKort";

export default function SkelettLista() {
    return (
        <section aria-hidden="true">
            <div className="prylar">
                {[1, 2, 3].map((id) => (
                    <SkelettKort key={id} />
                ))}
            </div>
        </section>
    )
}