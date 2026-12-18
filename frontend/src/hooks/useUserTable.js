import { useEffect, useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext";

/**
 * Fetches rows from a Supabase table scoped to the signed-in user and
 * exposes helpers to insert, update and delete rows without page-level
 * boilerplate.
 */
export function useUserTable(table, orderBy = "created_at", ascending = false) {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRows = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);
    setError("");

    const query = supabaseQuery(table, user.id, orderBy, ascending);
    const { data, error: fetchError } = await query;

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setRows(data ?? []);
    }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, user?.id, orderBy, ascending]);

  useEffect(() => {
    fetchRows();
  }, [fetchRows]);

  const insert = async (values) => {
    const { data, error: insertError } = await supabaseInsert(table, values);
    if (insertError) {
      setError(insertError.message);
      return null;
    }
    if (data) setRows((prev) => [data, ...prev]);
    return data;
  };

  const update = async (id, values) => {
    const { data, error: updateError } = await supabaseUpdate(table, id, values);
    if (updateError) {
      setError(updateError.message);
      return null;
    }
    if (data) setRows((prev) => prev.map((r) => (r.id === id ? data : r)));
    return data;
  };

  const remove = async (id) => {
    const { error: deleteError } = await supabaseDelete(table, id);
    if (deleteError) {
      setError(deleteError.message);
      return false;
    }
    setRows((prev) => prev.filter((r) => r.id !== id));
    return true;
  };

  return { rows, loading, error, refetch: fetchRows, insert, update, remove };
}

import { supabase } from "../lib/supabase";

function supabaseQuery(table, userId, orderBy, ascending) {
  return supabase
    .from(table)
    .select("*")
    .eq("user_id", userId)
    .order(orderBy, { ascending });
}

function supabaseInsert(table, values) {
  return supabase.from(table).insert(values).select().single();
}

function supabaseUpdate(table, id, values) {
  return supabase.from(table).update(values).eq("id", id).select().single();
}

function supabaseDelete(table, id) {
  return supabase.from(table).delete().eq("id", id);
}
