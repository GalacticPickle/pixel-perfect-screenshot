import { describe,it,expect } from 'vitest';
import { bookingSchema } from '@/lib/booking-schema';
import { packages } from '@/lib/site';
const valid={name:'Alex',business_name:'Test business',email:'alex@example.com',phone:'555-123-4567',preferred_date:'2027-01-10',preferred_time:'10:30',package:'Classic',additional_info:''};
describe('Preview request rules',()=>{it('accepts a complete request',()=>expect(bookingSchema.safeParse(valid).success).toBe(true));it('rejects invalid contact email',()=>expect(bookingSchema.safeParse({...valid,email:'bad'}).success).toBe(false));it('rejects unsupported packages',()=>expect(bookingSchema.safeParse({...valid,package:'Enterprise'}).success).toBe(false));it('requires a preferred time',()=>expect(bookingSchema.safeParse({...valid,preferred_time:''}).success).toBe(false));it('keeps the agreed package prices',()=>expect(packages.map(p=>p.price)).toEqual([300,500,800]));});
