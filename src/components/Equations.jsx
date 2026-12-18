/* Small MathML helpers: the formulas below are long enough without them. */
const I = ({ children }) => <mi>{children}</mi>;
const O = ({ children }) => <mo>{children}</mo>;
const N = ({ children }) => <mn>{children}</mn>;
const Sub = ({ b, s }) => (
  <msub>
    {b}
    {s}
  </msub>
);
const ij = (a, b) => (
  <mrow>
    <I>{a}</I>
    <I>{b}</I>
  </mrow>
);
const P = (sup, a, b) => (
  <msubsup>
    <I>P</I>
    {ij(a, b)}
    <mi mathvariant="normal">{sup}</mi>
  </msubsup>
);

export function IndexArt() {
  return (
    <figure className="art art-math" aria-label="Index formulas">
      <p className="art-label">Fisher, between countries j and k</p>
      <math display="block" className="math">
        <mrow>
          {P('F', 'j', 'k')}
          <O>=</O>
          <msup>
            <mrow>
              <O>(</O>
              {P('L', 'j', 'k')}
              <O>·</O>
              {P('P', 'j', 'k')}
              <O>)</O>
            </mrow>
            <mrow>
              <N>1</N>
              <mo lspace="0" rspace="0">
                /
              </mo>
              <N>2</N>
            </mrow>
          </msup>
        </mrow>
      </math>
      <p className="art-label">EKS, through all N countries</p>
      <math display="block" className="math">
        <mrow>
          {P('EKS', 'j', 'k')}
          <O>=</O>
          <munderover>
            <O>∏</O>
            <mrow>
              <I>l</I>
              <O>=</O>
              <N>1</N>
            </mrow>
            <I>N</I>
          </munderover>
          <msup>
            <mrow>
              <O>(</O>
              {P('F', 'j', 'l')}
              <O>·</O>
              {P('F', 'l', 'k')}
              <O>)</O>
            </mrow>
            <mrow>
              <N>1</N>
              <mo lspace="0" rspace="0">
                /
              </mo>
              <I>N</I>
            </mrow>
          </msup>
        </mrow>
      </math>
      <p className="art-label">Pairs to reconcile</p>
      <math display="block" className="math">
        <mrow>
          <mrow>
            <O>(</O>
            <mfrac linethickness="0">
              <N>26</N>
              <N>2</N>
            </mfrac>
            <O>)</O>
          </mrow>
          <O>=</O>
          <N>325</N>
        </mrow>
      </math>
      <figcaption>
        The Fisher index is the geometric mean of the Laspeyres and Paasche indices. EKS makes all 325
        pairwise comparisons among the 26 countries consistent with one another.
      </figcaption>
    </figure>
  );
}

export function EventEquation() {
  return (
    <math display="block" className="math">
      <mrow>
        <Sub b={<I>y</I>} s={ij('i', 't')} />
        <O>=</O>
        <Sub b={<I>α</I>} s={<I>i</I>} />
        <O>+</O>
        <Sub b={<I>λ</I>} s={<I>t</I>} />
        <O>+</O>
        <munder>
          <O>∑</O>
          <mrow>
            <I>k</I>
            <O>≠</O>
            <N>−1</N>
          </mrow>
        </munder>
        <Sub b={<I>β</I>} s={<I>k</I>} />
        <mn>𝟙</mn>
        <mrow>
          <O>[</O>
          <I>t</I>
          <O>−</O>
          <Sub b={<I>E</I>} s={<I>i</I>} />
          <O>=</O>
          <I>k</I>
          <O>]</O>
        </mrow>
        <O>+</O>
        <Sub b={<I>ε</I>} s={ij('i', 't')} />
      </mrow>
    </math>
  );
}
