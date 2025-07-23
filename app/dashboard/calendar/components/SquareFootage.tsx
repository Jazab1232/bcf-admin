import React from 'react'
import { Order } from '../../orders/page'
interface SquareFootageProps {
    currentOrder: Order | undefined
}
function SquareFootage({ currentOrder }: SquareFootageProps) {
    return (
        <div className="bg-[#F5F5F5] p-4 rounded border border-gray-300 text-[14px] text-[#666666] font-alexandria space-y-2">
            <div>{currentOrder?.property_address}, {currentOrder?.property_location}</div>
            <div className="space-y-1">
                <div>1st Level</div>
                <div>2nd Level</div>
                <div>3rd Level</div>
                <div className="border-t border-dashed border-[#666666] my-4 h-[10px]"></div>
                <div><strong>Total:</strong></div>
            </div>

            <div className="space-y-1 pt-2">
                <div>Garage:</div>
                <div>Mechanical:</div>
                <div>Storage:</div>
                <div>Crawl Space:</div>
                <div>Deck:</div>
                <div>Patio:</div>
                <div>Porch:</div>
                <div>Upper Deck:</div>
                <div>Balcony:</div>
                <div className="border-t  border-dashed border-[#666666] my-1"></div>
                <div><strong>Total:</strong></div>
            </div>

        </div>
    )
}

export default SquareFootage