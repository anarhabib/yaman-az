import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAdminText } from '@/features/admin/admin-text';
import { usePanelLocale } from '@/features/panel/panel-locale';
import { formatDateTime } from '@/utils/format';

export type Rule = {
  id: number;
  earn_percent: number;
  max_spend_percent: number;
  valid_months: number;
  effective_from: string;
};

function RuleRow({ rule, isCurrent }: { rule: Rule; isCurrent: boolean }) {
  const text = useAdminText().bonus.rules;
  const locale = usePanelLocale();

  return (
    <TableRow>
      <TableCell>
        {formatDateTime(rule.effective_from, locale)}
        {isCurrent && (
          <span className="bg-muted ml-2 rounded px-2 py-0.5 text-xs">
            {text.current}
          </span>
        )}
      </TableCell>
      <TableCell>{rule.earn_percent}</TableCell>
      <TableCell>{rule.max_spend_percent}</TableCell>
      <TableCell>{rule.valid_months}</TableCell>
    </TableRow>
  );
}

export function RuleTable({ rules }: { rules: Rule[] }) {
  const text = useAdminText().bonus.rules;

  return (
    <>
      <h2 className="mt-8 mb-3 text-xl">{text.history}</h2>
      <Card className="px-3 py-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{text.from}</TableHead>
              <TableHead>{text.earn}</TableHead>
              <TableHead>{text.maxSpend}</TableHead>
              <TableHead>{text.months}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((rule, index) => (
              <RuleRow key={rule.id} rule={rule} isCurrent={index === 0} />
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
