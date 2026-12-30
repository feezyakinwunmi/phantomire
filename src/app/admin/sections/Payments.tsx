"use client";

/** PAYMENTS: money received through Paystack. The website saves each one by itself. */

import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Button, Card, Empty, niceDate, PageHead, tableLook } from "../ui";

type Payment = {
  id: string | number;
  name: string | null;
  phone: string | null;
  email: string | null;
  promo_code: string | null;
  reference: string | null;
  amount?: number | null;
  paid_at: string;
};

export default function Payments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("form_payments").select("*").order("paid_at", { ascending: false });
    setPayments((data ?? []) as Payment[]);
    setFailed(Boolean(error));
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageHead title="Payments" note="Money received through Paystack on the website.">
        <Button onClick={load} disabled={loading}>{loading ? "Loading..." : "Refresh"}</Button>
      </PageHead>

      <Card className="overflow-hidden">
        {failed ? (
          <Empty>The payments could not be loaded. Check your network and press Refresh.</Empty>
        ) : payments.length === 0 ? (
          <Empty>{loading ? "Loading..." : "No payments yet. They will show here after Paystack confirms them."}</Empty>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead className={tableLook.head}>
                <tr>
                  <th className={tableLook.th}>From</th>
                  <th className={`${tableLook.th} text-right`}>Amount</th>
                  <th className={tableLook.th}>Code</th>
                  <th className={tableLook.th}>Reference</th>
                  <th className={tableLook.th}>Date</th>
                </tr>
              </thead>
              <tbody className={tableLook.body}>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className={tableLook.td}>
                      <p className="font-medium">{payment.name || payment.email}</p>
                      <p className="text-sm text-[#5a5766]">{[payment.phone, payment.name && payment.email].filter(Boolean).join(", ")}</p>
                    </td>
                    <td className={`${tableLook.td} text-right font-semibold tabular-nums`}>
                      {payment.amount == null ? <span className="font-normal text-[#5a5766]">Not saved</span> : `₦${Number(payment.amount).toLocaleString("en-NG")}`}
                    </td>
                    <td className={tableLook.td}>{payment.promo_code || <span className="text-[#5a5766]">None</span>}</td>
                    <td className={`${tableLook.td} text-sm break-all text-[#5a5766]`}>{payment.reference}</td>
                    <td className={`${tableLook.td} whitespace-nowrap`}>{niceDate(payment.paid_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
