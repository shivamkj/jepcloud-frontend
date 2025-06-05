// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Table } from 'ui/basic/table'

export default {
  title: 'Core/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

const invoices = [
  { invoice: 'INV001', paymentStatus: 'Paid', totalAmount: '$250.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV002', paymentStatus: 'Pending', totalAmount: '$150.00', paymentMethod: 'PayPal' },
  { invoice: 'INV003', paymentStatus: 'Unpaid', totalAmount: '$350.00', paymentMethod: 'Bank Transfer' },
  { invoice: 'INV004', paymentStatus: 'Paid', totalAmount: '$450.00', paymentMethod: 'Credit Card' },
  { invoice: 'INV005', paymentStatus: 'Paid', totalAmount: '$550.00', paymentMethod: 'PayPal' },
]

export const TableDemo = {
  render: (_) => (
    <Table>
      <caption>A list of your recent invoices.</caption>
      <thead>
        <tr>
          <th className="w-[100px]">Invoice</th>
          <th>Status</th>
          <th>Method</th>
          <th className="text-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        {invoices.map((invoice) => (
          <tr key={invoice.invoice}>
            <td className="font-medium">{invoice.invoice}</td>
            <td>{invoice.paymentStatus}</td>
            <td>{invoice.paymentMethod}</td>
            <td className="text-right">{invoice.totalAmount}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={3}>Total</td>
          <td className="text-right">$2,500.00</td>
        </tr>
      </tfoot>
    </Table>
  ),
  args: {},
}
