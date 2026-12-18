import { Header } from '../components/Editorial';
export default function NotFound() {
  return (
    <Header title="Page not found">
      <p>
        Try the <a href="/">homepage</a> or the <a href="/research">research index</a>.
      </p>
    </Header>
  );
}
