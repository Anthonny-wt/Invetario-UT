
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Manual env parsing
const envPath = path.resolve('.env.local');
let supabaseUrl = '';
let supabaseKey = '';

try {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
        const parts = line.split('=');
        if (parts.length >= 2) {
            const key = parts[0].trim();
            const value = parts.slice(1).join('=').trim();
            if (key === 'NEXT_PUBLIC_SUPABASE_URL') supabaseUrl = value;
            if (key === 'NEXT_PUBLIC_SUPABASE_ANON_KEY') supabaseKey = value;
        }
    });
} catch (e) {
    console.error('Error reading .env.local:', e.message);
}

if (!supabaseUrl || !supabaseKey) {
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const commonNames = [
    'users',
    'usuarios',
    'profiles',
    'perfiles',
    'empleados',
    'employees',
    'personal',
    'staff'
];

async function checkTables() {
    console.log('Probing tables...');

    for (const name of commonNames) {
        const { data, error } = await supabase.from(name).select('*').limit(1);

        if (!error) {
            console.log(`✅ Table FOUND: "${name}"`);
            if (data && data.length > 0) {
                console.log('Sample Data Keys:', Object.keys(data[0]));
            } else {
                console.log('Table is empty but exists.');
            }
            return;
        }
    }

    console.log('❌ No user/employee table found.');
}

checkTables();
