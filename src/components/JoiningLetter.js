import { amountToWords, formatSalaryINR } from '../utils/numberToWords';
import './JoiningLetter.css';

function Letterhead() {
  return (
    <header className="jl-letterhead">
      <h1 className="jl-company">GOPAL CONSTRUCTION</h1>
      <p className="jl-tagline">Government Approved Contractor</p>
    </header>
  );
}

function LetterFooter() {
  return (
    <footer className="jl-footer">
      <p>
        OFFICE ADRESS: -96, SUMERU CITY MALL NEAR SUDAMA CHOWK, MOTA VARACHHA,
        SURAT, GUJARAT 394101
      </p>
      <p>
        EMAIL:{' '}
        <a href="mailto:gopalconstruction539@gmail.com">
          gopalconstruction539@gmail.com
        </a>{' '}
        | GST NO. 24AAHFG2220K1ZQ
      </p>
      <p>OFFICE NO: - 8200840800</p>
    </footer>
  );
}

export default function JoiningLetter({ data }) {
  const {
    date,
    employeeName,
    mobile,
    title,
    positionTitle,
    jobRole,
    salary,
    joiningDate,
    probationMonths,
    partnerName,
    partnerRole,
  } = data;

  const salaryWords = amountToWords(salary);
  const salaryFormatted = formatSalaryINR(salary);
  const docsPage1 = [
    'Aadhaar Card',
    'PAN Card',
    'Living/Residence Certificate',
    'Degree Certificate',
    'Experience Certificate (if any)',
  ];
  const docsPage2 = ['Driving Licence', 'Passport-size Photographs'];

  return (
    <div className="jl-document" id="joining-letter-document">
      <section className="jl-page" data-page="1">
        <Letterhead />

        <h2 className="jl-title">JOINING LETTER</h2>

        <p className="jl-date">
          <strong>Date: {date}</strong>
        </p>

        <div className="jl-recipient">
          <p>
            <strong>To</strong>
          </p>
          <p>
            <strong>{employeeName}</strong>
          </p>
          <p>
            <strong>Mo.{mobile}</strong>
          </p>
        </div>

        <p className="jl-subject">
          <strong>Subject:</strong>{' '}
          <span className="jl-subject-text">
            Joining Letter for the Position of {positionTitle}
          </span>
        </p>

        <div className="jl-body">
          <p>
            Dear {title} {employeeName},
          </p>
          <p>We are pleased to welcome you to Gopal Construction.</p>
          <p>
            You are appointed to join our company as an {jobRole} with a monthly
            salary of ₹{salaryFormatted}/- (Rupees {salaryWords} Only).
          </p>
          <p>
            Your joining date will be on or after {joiningDate}, as mutually
            decided.
          </p>
          <p>Kindly note the following terms and conditions:</p>
          <ol className="jl-terms">
            <li>
              You will initially be on a probation period of {probationMonths}{' '}
              months.
            </li>
            <li>
              Based on your performance during the probation period, your
              employment may be confirmed as a permanent employee.
            </li>
            <li>
              No salary increase or additional benefits will be provided after
              the probation period unless specifically approved by the company.
            </li>
            <li>
              You are required to follow all company rules, regulations, and
              policies.
            </li>
            <li>
              At the time of joining, please bring the following original
              documents along with photocopies:
            </li>
          </ol>
          <ul className="jl-docs">
            {docsPage1.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </div>

        <LetterFooter />
      </section>

      <section className="jl-page" data-page="2">
        <Letterhead />

        <div className="jl-body jl-body-page2">
          <ul className="jl-docs">
            {docsPage2.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>

          <p className="jl-closing">
            We look forward to working with you and wish you a successful career
            with Gopal Construction
          </p>

          <div className="jl-signoff">
            <p className="jl-for">FOR, GOPAL CONSTRUCTION</p>
            <img
              className="jl-signature"
              src={`${process.env.PUBLIC_URL}/signature.png`}
              alt="Authorized signature"
            />
            <p className="jl-partner">{partnerRole}</p>
            <p className="jl-partner-name">({partnerName}) (MD)</p>
          </div>
        </div>

        <p className="jl-page-no">Page.2</p>
        <LetterFooter />
      </section>
    </div>
  );
}
