// import Greeting from "./components/Greeting";

// function App() {
//   return (
//     <div>
//       <Greeting name="Syed Mubarak" />
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from 'react';

// 1. Toggleable Sidebar
function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>☰ Toggle</button>
      {open && <div style={{width: 200, background: '#eee', padding: 10}}>Sidebar</div>}
    </div>
  );
}

// 2. Active Menu
function Menu() {
  const [active, setActive] = useState(0);
  return (
    <div>
      {['Home', 'About', 'Contact'].map((item, i) => (
        <button 
          key={i} 
          onClick={() => setActive(i)}
          style={{background: i === active ? 'blue' : '', color: i === active ? 'white' : ''}}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

// 3. Dropdown (closes outside)
function Dropdown() {
  const [open, setOpen] = useState(false);
  
  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);
  
  return (
    <div>
      <button onClick={(e) => { e.stopPropagation(); setOpen(!open); }}>▼ Menu</button>
      {open && <div style={{border: '1px solid #ccc'}}><div>Option 1</div><div>Option 2</div></div>}
    </div>
  );
}

// 4. Tooltip
function Tooltip() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <span onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} style={{textDecoration: 'underline'}}>
        Hover me
      </span>
      {show && <div style={{position: 'absolute', background: '#333', color: 'white', padding: 5}}>Tooltip</div>}
    </div>
  );
}

// 5. Accordion (one open at a time)
function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);
  const sections = ['Section 1', 'Section 2'];
  
  return (
    <div>
      {sections.map((section, i) => (
        <div key={i}>
          <div onClick={() => setOpenIndex(openIndex === i ? null : i)} style={{background: '#ddd', padding: 10, cursor: 'pointer'}}>
            {section}
          </div>
          {openIndex === i && <div style={{padding: 10}}>Content {i + 1}</div>}
        </div>
      ))}
    </div>
  );
}

// 6-7. Modal with ESC and scroll disable
function ModalComponent() {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setShow(false);
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  
  useEffect(() => {
    document.body.style.overflow = show ? 'hidden' : '';
  }, [show]);
  
  return (
    <div>
      <button onClick={() => setShow(true)}>Open Modal</button>
      {show && (
        <div style={{position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: 20, zIndex: 1000}}>
          <p>Modal (ESC to close)</p>
          <button onClick={() => setShow(false)}>Close</button>
        </div>
      )}
    </div>
  );
}

// 8. Auto-hide Notification
function Notification() {
  const [show, setShow] = useState(false);
  
  const showNotif = () => {
    setShow(true);
    setTimeout(() => setShow(false), 3000);
  };
  
  return (
    <div>
      <button onClick={showNotif}>Show Notification</button>
      {show && (
        <div style={{position: 'fixed', top: 10, right: 10, background: 'green', color: 'white', padding: 10}}>
          Auto-hides in 3s
        </div>
      )}
    </div>
  );
}

// 9-10. Sticky Header & Back to Top
function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToTop = () => window.scrollTo({top: 0, behavior: 'smooth'});
  
  return (
    <div>
      <div style={{position: scrolled ? 'fixed' : 'static', top: 0, background: '#f0f0f0', padding: 20, width: '100%'}}>
        Header {scrolled ? '(Sticky)' : ''}
      </div>
      <div style={{height: 300}}>Scroll down...</div>
      {scrolled && (
        <button onClick={scrollToTop} style={{position: 'fixed', bottom: 20, right: 20}}>↑ Top</button>
      )}
    </div>
  );
}

// 11. Responsive Navbar (state-based)
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>Nav ({open ? 'Open' : 'Closed'})</button>
      {open && <div>Nav Links</div>}
    </div>
  );
}

// 12-13. Form Field with Helper
function FormField() {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <input 
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{borderColor: focused ? 'blue' : ''}}
        placeholder="Focus me"
      />
      {focused && <div style={{fontSize: 12, color: '#666'}}>Helper text</div>}
    </div>
  );
}

// 14-15. Password with Strength & Visibility
function PasswordField() {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  
  const strength = Math.min(password.length * 20, 100);
  const color = strength < 50 ? 'red' : strength < 80 ? 'orange' : 'green';
  
  return (
    <div>
      <input 
        type={visible ? 'text' : 'password'} 
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button onClick={() => setVisible(!visible)}>{visible ? '👁' : '👁‍🗨'}</button>
      <div style={{height: 5, width: strength + '%', background: color}}></div>
    </div>
  );
}

// 16. Multi-select Dropdown
function MultiSelect() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const options = ['Option 1', 'Option 2', 'Option 3'];
  
  const toggleOption = (option) => {
    setSelected(prev => 
      prev.includes(option) 
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
  };
  
  return (
    <div>
      <button onClick={() => setOpen(!open)}>Select ({selected.length})</button>
      {open && (
        <div style={{border: '1px solid #ccc'}}>
          {options.map(option => (
            <div key={option}>
              <input 
                type="checkbox" 
                checked={selected.includes(option)}
                onChange={() => toggleOption(option)}
              />
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 17. Filter by Tags
function TagFilter() {
  const [selectedTag, setSelectedTag] = useState('all');
  const items = [
    {name: 'Apple', tag: 'fruit'},
    {name: 'Carrot', tag: 'vegetable'},
    {name: 'Banana', tag: 'fruit'}
  ];
  
  const filtered = selectedTag === 'all' 
    ? items 
    : items.filter(item => item.tag === selectedTag);
  
  return (
    <div>
      <button onClick={() => setSelectedTag('all')}>All</button>
      <button onClick={() => setSelectedTag('fruit')}>Fruits</button>
      <button onClick={() => setSelectedTag('vegetable')}>Vegetables</button>
      <ul>
        {filtered.map(item => <li key={item.name}>{item.name}</li>)}
      </ul>
    </div>
  );
}

// 18. Search with Debounce
function SearchDebounce() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState(['Apple', 'Banana', 'Cherry']);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setResults(['Apple', 'Banana', 'Cherry'].filter(item => 
        item.toLowerCase().includes(search.toLowerCase())
      ));
    }, 300);
    
    return () => clearTimeout(timer);
  }, [search]);
  
  return (
    <div>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." />
      <ul>{results.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

// 19-20. Sorting & Count
function SortList() {
  const [items, setItems] = useState(['Banana', 'Apple', 'Cherry']);
  const [order, setOrder] = useState('asc');
  
  const sorted = [...items].sort();
  if (order === 'desc') sorted.reverse();
  
  return (
    <div>
      <button onClick={() => setOrder('asc')}>A-Z</button>
      <button onClick={() => setOrder('desc')}>Z-A</button>
      <ul>{sorted.map(item => <li key={item}>{item}</li>)}</ul>
      <p>Total: {sorted.length}</p>
    </div>
  );
}

// 21-22. Pagination
function Pagination() {
  const [page, setPage] = useState(1);
  const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
  const perPage = 2;
  const start = (page - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);
  
  return (
    <div>
      <div>{pageItems.join(', ')}</div>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
      <button disabled={page * perPage >= items.length} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

// 23-25. Step Progress
function Steps() {
  const [step, setStep] = useState(1);
  const [valid, setValid] = useState(false);
  
  return (
    <div>
      <div style={{display: 'flex', gap: 10}}>
        {[1, 2, 3].map(num => (
          <div key={num} style={{background: step >= num ? 'blue' : 'gray', color: 'white', padding: 10}}>
            {num}
          </div>
        ))}
      </div>
      <div>Step {step}</div>
      <input type="text" onChange={e => setValid(e.target.value.trim().length > 0)} placeholder="Required for next" />
      <button onClick={() => setStep(step - 1)} disabled={step === 1}>Prev</button>
      <button onClick={() => setStep(step + 1)} disabled={step === 3 || !valid}>Next</button>
    </div>
  );
}

// 26-30. Shopping Cart
function ShoppingCart() {
  const [items, setItems] = useState([
    {id: 1, name: 'Item 1', price: 10, qty: 1},
    {id: 2, name: 'Item 2', price: 20, qty: 1}
  ]);
  const [discount, setDiscount] = useState(0);
  
  const updateQty = (id, change) => {
    setItems(items.map(item => 
      item.id === id ? {...item, qty: Math.max(1, item.qty + change)} : item
    ));
  };
  
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const total = subtotal * (1 - discount);
  
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>
          {item.name}: ${item.price} × 
          <button onClick={() => updateQty(item.id, -1)}>-</button>
          {item.qty}
          <button onClick={() => updateQty(item.id, 1)}>+</button>
          = ${item.price * item.qty}
          <button onClick={() => removeItem(item.id)}>X</button>
        </div>
      ))}
      <p>Subtotal: ${subtotal}</p>
      <p>Total: ${total.toFixed(2)}</p>
      <button onClick={() => setDiscount(0.1)}>Apply 10% Discount</button>
      <button onClick={() => {
        setItems([{id: 1, name: 'Item 1', price: 10, qty: 1}, {id: 2, name: 'Item 2', price: 20, qty: 1}]);
        setDiscount(0);
      }}>Reset</button>
    </div>
  );
}

// 31-32. Reusable Modal
function ReusableModal({ show, onClose, children }) {
  if (!show) return null;
  
  return (
    <div style={{position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', padding: 20, border: '1px solid #ccc'}}>
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  );
}

function ModalDemo() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(true)}>Open Reusable Modal</button>
      <ReusableModal show={show} onClose={() => setShow(false)}>
        <p>Dynamic Modal Content</p>
      </ReusableModal>
    </div>
  );
}

// 33-34. Reusable Input with Validation
function ValidatedInput({ type = 'text', error, ...props }) {
  return (
    <div>
      <input type={type} {...props} style={{borderColor: error ? 'red' : ''}} />
      {error && <div style={{color: 'red', fontSize: 12}}>{error}</div>}
    </div>
  );
}

function InputDemo() {
  const [email, setEmail] = useState('');
  const error = email && !email.includes('@') ? 'Invalid email' : '';
  
  return (
    <ValidatedInput 
      type="email" 
      value={email} 
      onChange={e => setEmail(e.target.value)} 
      error={error}
      placeholder="Email"
    />
  );
}

// 35-36. Reusable Alert
function Alert({ type, children }) {
  const colors = {
    success: 'green',
    error: 'red',
    warning: 'orange'
  };
  
  return (
    <div style={{background: colors[type], color: 'white', padding: 10, margin: 10}}>
      {children}
    </div>
  );
}

function AlertDemo() {
  return (
    <div>
      <Alert type="success">Success!</Alert>
      <Alert type="error">Error!</Alert>
      <Alert type="warning">Warning!</Alert>
    </div>
  );
}

// 37-40. Reusable Table
function Table({ headers, rows }) {
  const [hoverRow, setHoverRow] = useState(null);
  
  if (rows.length === 0) {
    return <div>No data</div>;
  }
  
  return (
    <table border={1} style={{width: '100%'}}>
      <thead>
        <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr 
            key={i} 
            onMouseEnter={() => setHoverRow(i)}
            onMouseLeave={() => setHoverRow(null)}
            style={{background: hoverRow === i ? '#f0f0f0' : ''}}
          >
            {row.map((cell, j) => <td key={j}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TableDemo() {
  const headers = ['Name', 'Age'];
  const rows = [['John', 25], ['Jane', 30]];
  
  return <Table headers={headers} rows={rows} />;
}

// 41. Dependent Fields
function DependentForm() {
  const [showExtra, setShowExtra] = useState(false);
  
  return (
    <div>
      <select onChange={e => setShowExtra(e.target.value === 'yes')}>
        <option value="">Select</option>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
      {showExtra && <input placeholder="Extra field appears when Yes" />}
    </div>
  );
}

// 42. Enable Submit When Valid
function ValidForm() {
  const [input, setInput] = useState('');
  const isValid = input.trim().length > 0;
  
  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Required" />
      <button disabled={!isValid}>Submit</button>
    </div>
  );
}

// 43-44. Confirmation & Undo
function DeleteWithConfirm() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [undoVisible, setUndoVisible] = useState(false);
  
  const handleDelete = () => {
    setDeleted(true);
    setUndoVisible(true);
    setTimeout(() => setUndoVisible(false), 3000);
  };
  
  return (
    <div>
      <button onClick={() => setShowConfirm(true)}>Delete Item</button>
      {showConfirm && (
        <div>
          <p>Are you sure?</p>
          <button onClick={() => { handleDelete(); setShowConfirm(false); }}>Yes</button>
          <button onClick={() => setShowConfirm(false)}>No</button>
        </div>
      )}
      {deleted && <p>Item deleted</p>}
      {undoVisible && <button onClick={() => { setDeleted(false); setUndoVisible(false); }}>Undo</button>}
    </div>
  );
}

// 45. Live Preview
function LivePreview() {
  const [text, setText] = useState('');
  
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Type for preview" />
      <div style={{border: '1px solid #ccc', padding: 10, marginTop: 10}}>
        Preview: {text}
      </div>
    </div>
  );
}

// 46. Sync Inputs
function SyncInputs() {
  const [value, setValue] = useState('');
  
  return (
    <div>
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Input 1" />
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Input 2" />
    </div>
  );
}

// 47-48. localStorage Persistence
function PersistInput() {
  const [value, setValue] = useState(() => {
    return localStorage.getItem('savedText') || '';
  });
  
  useEffect(() => {
    localStorage.setItem('savedText', value);
  }, [value]);
  
  return (
    <div>
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Type and refresh" />
      <button onClick={() => { localStorage.removeItem('savedText'); setValue(''); }}>Clear</button>
    </div>
  );
}

// 49-50. API Simulation with Loader
function SimulateAPI() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  
  const fetchData = () => {
    setLoading(true);
    setTimeout(() => {
      setData('Data loaded at ' + new Date().toLocaleTimeString());
      setLoading(false);
    }, 1000);
  };
  
  return (
    <div>
      <button onClick={fetchData} disabled={loading}>Load Data</button>
      {loading && <div>Loading...</div>}
      {data && <div>{data}</div>}
    </div>
  );
}

// Main App
function App() {
  return (
    <div style={{padding: 20}}>
      <h1>50 React Tasks</h1>
      
      <h2>1. Sidebar</h2>
      <Sidebar />
      
      <h2>2. Active Menu</h2>
      <Menu />
      
      <h2>3. Dropdown</h2>
      <Dropdown />
      
      <h2>4. Tooltip</h2>
      <Tooltip />
      
      <h2>5. Accordion</h2>
      <Accordion />
      
      <h2>6-7. Modal</h2>
      <ModalComponent />
      
      <h2>8. Notification</h2>
      <Notification />
      
      <h2>9-10. Sticky Header</h2>
      <StickyHeader />
      
      <h2>11. Navbar</h2>
      <Navbar />
      
      <h2>12-13. Form Field</h2>
      <FormField />
      
      <h2>14-15. Password Field</h2>
      <PasswordField />
      
      <h2>16. Multi-select</h2>
      <MultiSelect />
      
      <h2>17. Tag Filter</h2>
      <TagFilter />
      
      <h2>18. Search with Debounce</h2>
      <SearchDebounce />
      
      <h2>19-20. Sorting</h2>
      <SortList />
      
      <h2>21-22. Pagination</h2>
      <Pagination />
      
      <h2>23-25. Steps</h2>
      <Steps />
      
      <h2>26-30. Shopping Cart</h2>
      <ShoppingCart />
      
      <h2>31-32. Reusable Modal</h2>
      <ModalDemo />
      
      <h2>33-34. Validated Input</h2>
      <InputDemo />
      
      <h2>35-36. Alert</h2>
      <AlertDemo />
      
      <h2>37-40. Table</h2>
      <TableDemo />
      
      <h2>41. Dependent Fields</h2>
      <DependentForm />
      
      <h2>42. Valid Form</h2>
      <ValidForm />
      
      <h2>43-44. Delete Confirm</h2>
      <DeleteWithConfirm />
      
      <h2>45. Live Preview</h2>
      <LivePreview />
      
      <h2>46. Sync Inputs</h2>
      <SyncInputs />
      
      <h2>47-48. localStorage</h2>
      <PersistInput />
      
      <h2>49-50. API Simulation</h2>
      <SimulateAPI />
    </div>
  );
}

export default App;